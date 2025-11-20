<template>
    <div>
        <n-space vertical>
            <n-space>
                <n-button type="info" @click="openDraw">
                    <template #icon>
                        <Icon icon="material-symbols:search" />
                    </template>搜索条件</n-button>
                <n-button type="success" @click="(e) => openModal()" v-auth="'/steelproduct/add'">
                    <template #icon>
                        <Icon icon="material-symbols:add" />
                    </template>新增条目
                </n-button>
            </n-space>

            <n-data-table remote :single-line="false" :columns="columns" :data="list" :loading="loading"
                :pagination="form" :row-key="(row: steelProduct) => row.id" :form="form" />
        </n-space>
        <n-drawer :mask-closable="false" v-model:show="active" :width="500" placement="left">
            <n-drawer-content title="搜索条件" closable>
                <n-form :model="form" label-placement="left" label-width="auto">
                    <n-form-item path="name" label="钢材产品名称">
                        <n-input v-model:value="form.name" placeholder="请输钢材产品名称" />
                    </n-form-item>
                    <n-button :loading="loading" block type="primary" attr-type="submit"
                        @click="form.onUpdatePageSize!(7)">
                        搜 索
                    </n-button>
                </n-form>
            </n-drawer-content>
        </n-drawer>
        <n-modal v-model:show="visible" :mask-closable="false">
            <n-card style="width: 600px" :title="`${model.id ? '编辑' : '新增'}钢材产品`" :bordered="false" size="huge"
                role="dialog" aria-modal="true">
                <n-form ref="validform" :rules="rules" :model="model" label-placement="left" label-width="auto">
                    <n-form-item path="company" label="公司" v-auth-bloc="'/steelproduct/add'">
                        <n-select label-field="SimpleName" value-field="Id" v-model:value="model.company" filterable
                            placeholder="公司" :options="companyOption" :loading="loading" clearable />
                    </n-form-item>
                    <n-form-item path="name" label="钢材产品名称">
                        <n-input v-model:value="model.name" placeholder="请输入钢材产品名称" />
                    </n-form-item>
                    <n-form-item path="code" label="钢材产品编码">
                        <n-input v-model:value="model.code" placeholder="请输入钢材产品编码" />
                    </n-form-item>
                    <n-form-item path="density" label="钢材产品密度">
                        <n-input-number v-model:value="model.density" placeholder="请输入钢材产品密度" />
                    </n-form-item>
                </n-form>
                <template #footer>
                    <n-space>
                        <n-button @click="visible = false">取 消</n-button>
                        <n-button type="success" :loading="loading" attr-type="submit" @click="addModel">
                            提 交
                        </n-button>
                    </n-space>
                </template>
            </n-card>
        </n-modal>
    </div>
</template>

<script lang="ts" setup>
defineOptions({
    name: '/steelproduct'
})
import { h, onMounted, reactive, ref, render, useTemplateRef } from 'vue';
import { Icon } from '@iconify/vue';
import { companyListbyUser } from '@/api/usr/company';
import { NButton, NButtonGroup, NTag, useThemeVars } from 'naive-ui';
import { recursion } from '@/utils';
import { authPermission } from '@/directive/auth';
import { deleteSteelproduct, getSteelproductList, saveSteelproduct } from '@/api/whse/steelproduct';

const loading = ref(false)
const active = ref(false)
const openDraw = () => {
    active.value = true
}
onMounted(() => {
    fetchData()
})
// model
const openModal = (query?: steelProduct) => {
    visible.value = true
    model.value = query ?? {}
    companyListbyUser().then(res => {
        companyOption.value = JSON.parse(res.data)
    })
}
const validform = useTemplateRef('validform')
const visible = ref(false)
const model = ref<steelProduct>({})
const companyOption = ref([])
const rules = {
    name: { required: true, message: '请输入钢材产品名称', trigger: 'input' },
    density: { required: true, message: '请输入钢材产品密度' },
    code: { required: true, message: '请输入钢材产品编码', trigger: 'input' },
}
const addModel = (e: MouseEvent) => {
    e.preventDefault()
    validform.value.validate((errors: any) => {
        if (!errors) {
            loading.value = true
            saveSteelproduct(model.value).then(() => {
                window.$message.success('提交成功')
                visible.value = false
                fetchData()
            }).finally(() => loading.value = false)
        }
    })
}
// table
const list = ref([])
const editButton = (row: steelProduct) => {
    return h(
        NButton,
        {
            loading: loading.value,
            disabled: !authPermission.auth("/steelproduct/edit"),
            renderIcon: () => h(Icon, { icon: "material-symbols:edit-outline" }),
            style: { color: useThemeVars().value.infoColor },
            onClick: () => {
                const shadow = recursion(row);
                openModal(shadow);
            },
        },
        {
            default: () => "编辑",
        }
    );
};
const delButton = (row: steelProduct) => {
    return h(
        NButton,
        {
            disabled: !authPermission.auth("/steelproduct/delete"),
            renderIcon: () => h(Icon, { icon: "material-symbols:delete-outline-rounded" }),
            style: { color: useThemeVars().value.errorColor },
            onClick: () => {
                window.$dialog.warning({
                    title: "提示",
                    content: "确认删除该记录？",
                    positiveText: "确定",
                    onPositiveClick: () => {
                        loading.value = true;
                        deleteSteelproduct(row.id)
                            .then(() => {
                                window.$message.success("删除成功");
                                fetchData();
                            })
                            .finally(() => {
                                loading.value = false;
                            });
                    },
                });
            },
        },
        {
            default: () => "删除",
        }
    );
};
const optionsButton = (row: steelProduct) =>
    h(NButtonGroup, () => [editButton(row), delButton(row)]);

const columns = [
    { title: "钢材产品名称", key: "name" },
    { title: "钢材产品编码", key: "code" },
    { title: "钢材产品密度", key: "density" },
    {
        title: '操作', key: 'options', width: 120, render(row: steelProduct) {
            return h(optionsButton(row));
        }
    }
]
const fetchData = () => {
    loading.value = true
    getSteelproductList(form).then(res => {
        list.value = res.data.items
        form.itemCount = res.data.totalCount
        active.value = false
    }).finally(() => loading.value = false)
}
const form: paginationType & steelProduct = reactive({
    page: 1,
    pageIndex: 1,
    itemCount: 0,
    showSizePicker: true,
    pageSize: 7,
    pageSizes: [3, 5, 7],
    onChange: (page: number) => {
        form.pageIndex = form.page = page;
        fetchData();
    },
    onUpdatePageSize: (pageSize: number) => {
        form.pageSize = pageSize;
        form.pageIndex = form.page = 1;
        fetchData();
    },
});
</script>
