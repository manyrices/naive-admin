<template>
    <div>
        <n-space vertical>
            <n-space>
                <n-button type="info" @click="openDraw">
                    <template #icon>
                        <Icon icon="material-symbols:search" />
                    </template>搜索条件</n-button>
                <n-button type="success" @click="(e) => openModal()" v-auth="'/goodstype/add'">
                    <template #icon>
                        <Icon icon="material-symbols:add" />
                    </template>新增条目
                </n-button>
            </n-space>

            <n-data-table remote :single-line="false" :columns="columns" :data="list" :loading="loading"
                :pagination="form" :row-key="(row: goodsInfo) => row.id" :form="form" />
        </n-space>
        <n-drawer :mask-closable="false" v-model:show="active" :width="500" placement="left">
            <n-drawer-content title="搜索条件" closable>
                <n-form :model="form" label-placement="left" label-width="auto">
                    <n-form-item path="name" label="类型名称">
                        <n-input v-model:value="form.name" placeholder="请输入类型名称" />
                    </n-form-item>
                    <n-form-item path="code" label="类型编码">
                        <n-input v-model:value="form.code" placeholder="请输入类型编码" />
                    </n-form-item>
                    <n-form-item path="steel" label="是否钢材">
                        <n-radio-group v-model:value="form.steel">
                            <n-radio-button :key="1" :value="true">是</n-radio-button>
                            <n-radio-button :key="2" :value="false">否</n-radio-button>
                        </n-radio-group>
                    </n-form-item>
                    <n-form-item path="processing" label="可加工">
                        <n-radio-group v-model:value="form.processing">
                            <n-radio-button :key="1" :value="true">是</n-radio-button>
                            <n-radio-button :key="2" :value="false">否</n-radio-button>
                        </n-radio-group>
                    </n-form-item>
                    <n-button :loading="loading" block type="primary" attr-type="submit"
                        @click="form.onUpdatePageSize!(7)">
                        搜 索
                    </n-button>
                </n-form>
            </n-drawer-content>
        </n-drawer>
        <n-modal v-model:show="visible" :mask-closable="false">
            <n-card style="width: 600px" :title="`${model.id ? '编辑' : '新增'}货品类型`" :bordered="false" size="huge"
                role="dialog" aria-modal="true">
                <n-form ref="validform" :rules="rules" :model="model" label-placement="left" label-width="auto">
                    <n-form-item path="company" label="公司" v-auth-bloc="'/goodstype/add'">
                        <n-select label-field="SimpleName" value-field="Id" v-model:value="model.company" filterable
                            placeholder="公司" :options="companyOption" :loading="loading" clearable />
                    </n-form-item>
                    <n-form-item path="name" label="类型名称">
                        <n-input v-model:value="model.name" placeholder="请输入类型名称" />
                    </n-form-item>
                    <n-form-item path="ordinal" label="类型序号">
                        <n-input-number v-model:value="model.ordinal" placeholder="请输入类型序号" />
                    </n-form-item>
                    <n-form-item path="code" label="类型编码">
                        <n-input v-model:value="model.code" placeholder="请输入类型编码" />
                    </n-form-item>
                    <n-form-item path="steel" label="是否钢材">
                        <n-radio-group v-model:value="model.steel">
                            <n-radio-button :key="1" :value="true">是</n-radio-button>
                            <n-radio-button :key="2" :value="false">否</n-radio-button>
                        </n-radio-group>
                    </n-form-item>
                    <n-form-item path="processing" label="可加工">
                        <n-radio-group v-model:value="model.processing">
                            <n-radio-button :key="1" :value="true">是</n-radio-button>
                            <n-radio-button :key="2" :value="false">否</n-radio-button>
                        </n-radio-group>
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
    name: '/goodstype'
})
import { h, onMounted, reactive, ref, render, useTemplateRef } from 'vue';
import { Icon } from '@iconify/vue';
import { companyListbyUser } from '@/api/usr/company';
import { deleteGoodStype, getStypeList, saveGoodStype } from '@/api/whse/goodstype';
import { NButton, NButtonGroup, NTag, useThemeVars } from 'naive-ui';
import { recursion } from '@/utils';
import { authPermission } from '@/directive/auth';

const loading = ref(false)
const active = ref(false)
const openDraw = () => {
    active.value = true
}
onMounted(() => {
    fetchData()
})
// model
const openModal = (query?: goodsType) => {
    visible.value = true
    model.value = query ?? {}
    companyListbyUser().then(res => {
        companyOption.value = JSON.parse(res.data)
    })
}
const validform = useTemplateRef('validform')
const visible = ref(false)
const model = ref<goodsType>({})
const companyOption = ref([])
const rules = {
    name: { required: true, message: '请输入类型名称' },
    ordinal: { required: true, message: '请输入类型序号' },
    code: { required: true, message: '请输入类型编码' },
    steel: { required: true, message: '请确认是否钢材' },
    processing: { required: true, message: '请确认可否加工' }
}
const addModel = (e: MouseEvent) => {
    e.preventDefault()
    validform.value.validate((errors: any) => {
        if (!errors) {
            loading.value = true
            saveGoodStype(model.value).then(() => {
                window.$message.success('提交成功')
                visible.value = false
                fetchData()
            }).finally(() => loading.value = false)
        }
    })
}
// table
const list = ref([])
const editButton = (row: goodsType) => {
    return h(
        NButton,
        {
            loading: loading.value,
            disabled: !authPermission.auth("/goodstype/edit"),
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
const delButton = (row: goodsType) => {
    return h(
        NButton,
        {
            disabled: !authPermission.auth("/goodstype/del"),
            renderIcon: () => h(Icon, { icon: "material-symbols:delete-outline-rounded" }),
            style: { color: useThemeVars().value.errorColor },
            onClick: () => {
                window.$dialog.warning({
                    title: "提示",
                    content: "确认删除该记录？",
                    positiveText: "确定",
                    onPositiveClick: () => {
                        loading.value = true;
                        deleteGoodStype(row.id)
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
const optionsButton = (row: goodsType) =>
    h(NButtonGroup, () => [editButton(row), delButton(row)]);

const columns = [
    { title: "类型名称", key: "name" },
    { title: "类型编码", key: "code" },
    { title: "类型序号", key: "ordinal" },
    {
        title: "是否为钢材", key: "steel", render(row: goodsType) {
            return h(
                // @ts-ignore
                NTag,
                {
                    // @ts-ignore
                    type: row.steel ? 'success' : 'info',
                    bordered: false,
                    size: "small",
                },
                {
                    // @ts-ignore
                    default: () => row.steel ? '是' : '否',
                }
            );
        }
    },
    {
        title: "是否可加工", key: "processing", render(row: goodsType) {
            return h(
                // @ts-ignore
                NTag,
                {
                    // @ts-ignore
                    type: row.processing ? 'success' : 'info',
                    bordered: false,
                    size: "small",
                },
                {
                    // @ts-ignore
                    default: () => row.processing ? '是' : '否',
                }
            );
        }
    },
    {
        title: '操作', key: 'options', width: 120, render(row: goodsType) {
            return h(optionsButton(row));
        }
    }
]
const fetchData = () => {
    loading.value = true
    getStypeList(form).then(res => {
        list.value = res.data.items
        form.itemCount = res.data.totalCount
        active.value = false
    }).finally(() => loading.value = false)
}
const form: paginationType & goodsType = reactive({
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
