<template>
    <div>
        <n-space vertical>
            <n-space>
                <n-button type="info" @click="openDraw">
                    <template #icon>
                        <Icon icon="material-symbols:search" />
                    </template>搜索条件</n-button>
                <n-button type="success" @click="openModal" v-auth="'/wmsgoods/add'">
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
                    <n-form-item path="steelMill" label="钢厂">
                        <n-select label-field="name" value-field="id" v-model:value="form.steelMill" filterable
                            placeholder="搜索钢厂" :options="steelMillOptions" :loading="loading" clearable />
                    </n-form-item>
                    <n-form-item path="steelProduct" label="钢材类别">
                        <n-select label-field="text" multiple value-field="id" v-model:value="form.steelProduct"
                            filterable placeholder="搜索钢材类别" :options="steelProductOptions" :loading="loading"
                            clearable />
                    </n-form-item>
                    <n-form-item path="steelGrade" label="钢材牌号">
                        <n-select label-field="name" multiple value-field="id" v-model:value="form.steelGrade"
                            filterable placeholder="搜索钢材牌号" :options="steelGradeOptions" :loading="loading" clearable />
                    </n-form-item>
                    <n-form-item path="tick" label="厚度">
                        <n-input-group>
                            <n-input-number placeholder="最小厚度" v-model:value="form.minThickness" :style="{ width: '33%' }" />
                            <n-input-number placeholder="最大厚度" v-model:value="form.maxThickness" :style="{ width: '33%' }" />
                        </n-input-group>
                    </n-form-item>
                    <n-form-item path="tick" label="宽度">
                        <n-input-group>
                            <n-input-number placeholder="最小宽度" v-model:value="form.minWidth" :style="{ width: '33%' }" />
                            <n-input-number placeholder="最大宽度" v-model:value="form.maxWidth" :style="{ width: '33%' }" />
                        </n-input-group>
                    </n-form-item>
                    <n-form-item path="tick" label="长度">
                        <n-input-group>
                            <n-input-number placeholder="最小长度" v-model:value="form.minLength" :style="{ width: '33%' }" />
                            <n-input-number placeholder="最大长度" v-model:value="form.maxLength" :style="{ width: '33%' }" />
                        </n-input-group>
                    </n-form-item>
                    <n-button :loading="loading" block type="primary" attr-type="submit"
                        @click="form.onUpdatePageSize!(7)">
                        搜 索
                    </n-button>
                </n-form>
            </n-drawer-content>
        </n-drawer>
        <n-modal v-model:show="visible" :mask-closable="false">
            <n-card style="width: 600px" title="新增货品" :bordered="false" size="huge" role="dialog" aria-modal="true">
                <n-form ref="validform" :rules="rules" :model="model" label-placement="left" label-width="auto">
                    <n-form-item path="company" label="公司" v-auth-bloc="'/wmsgoods/add'">
                        <n-select label-field="SimpleName" value-field="Id" v-model:value="model.company" filterable
                            placeholder="公司" :options="companyOption" :loading="loading" clearable
                            @update:value="searchSteelMill({ company: model.company, pageSize: 1000 })" />
                    </n-form-item>
                    <n-form-item path="steelMill" label="钢厂">
                        <n-select label-field="name" value-field="id" v-model:value="model.steelMill" filterable
                            placeholder="搜索钢厂" :options="steelMillOptions" :loading="loading" clearable />
                    </n-form-item>
                    <n-form-item path="steelProduct" label="钢材类别">
                        <n-select label-field="text" value-field="id" v-model:value="model.steelProduct" filterable
                            placeholder="搜索钢材类别" :options="steelProductOptions" :loading="loading" clearable
                            @update:value="(value: any) => searchSteelGradeOptions({
                                pageIndex: 1,
                                pageSize: 1000,
                                name: '',
                                company: model.company,
                                productId: value
                            }).then(()=> model.steelGrade = undefined)" />
                    </n-form-item>
                    <n-form-item path="steelGrade" label="钢材牌号">
                        <n-select label-field="name" value-field="id" v-model:value="model.steelGrade" filterable
                            placeholder="搜索钢材牌号" :options="steelGradeOptions" :loading="loading" clearable />
                    </n-form-item>
                    <n-form-item path="thickness" label="厚度">
                        <n-input-number :min="0" placeholder="厚度" v-model:value="model.thickness" />
                    </n-form-item>
                    <n-form-item path="width" label="宽度">
                        <n-input-number :min="0" placeholder="宽度" v-model:value="model.width" />
                    </n-form-item>
                    <n-form-item path="length" label="长度">
                        <n-input-number :min="0" placeholder="长度" v-model:value="model.length" />
                    </n-form-item>
                    <n-form-item path="profileTips" label="型材描述">
                        <n-input placeholder="型材描述" v-model:value="model.profileTips" />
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
    name: '/wmsgoods'
})
import { onMounted, reactive, ref, useTemplateRef } from 'vue';
import { getSteelmillList } from '@/api/whse/steelmill.ts'
import { steelproductidAndTextList } from '@/api/whse/steelproduct';
import { addWmsgoods, getWmsgoods } from '@/api/whse/wmsgood';
import { getSteelgradeList } from '@/api/whse/steelgrade';
import { Icon } from '@iconify/vue';
import { companyListbyUser } from '@/api/usr/company';

const loading = ref(false)
const active = ref(false)
const openDraw = () => {
    active.value = true
    searchSteelMill()
    searchSteelGradeOptions()
    searchSteelProdOptions()
}
onMounted(() => {
    fetchData()
})
// model
const openModal = () => {
    visible.value = true
    model.value = {}
    searchSteelMill({ company: model.value.company, pageSize: 1000 })
    searchSteelProdOptions()
    companyListbyUser().then(res => {
        companyOption.value = JSON.parse(res.data)
    })
}
const validform = useTemplateRef('validform')
const visible = ref(false)
const model = ref<goodsInfo>({})
const companyOption = ref([])
const rules = {
    steelMill: { required: true, message: '请选择钢厂'},
    steelProduct: { required: true, message: '请选择钢材类别'},
    steelGrade: { required: true, message: '请选择钢材牌号'},
    thickness: { required: true, message: '请输入厚度'},
    width: { required: true, message: '请输入宽度'},
    length: { required: true, message: '请输入长度'}
}
const addModel = (e: MouseEvent) => {
    e.preventDefault()
    validform.value.validate((errors: any)=> {
        if (!errors) {
            loading.value = true
            model.value.length = '' + model.value.length
            addWmsgoods(model.value).then(()=> {
                window.$message.success('提交成功')
                visible.value = false
                fetchData()
            }).finally(()=> loading.value = false)
        }
    })
}
// table
const list = ref([])
const columns = [
    { title: "钢厂", key: "steelMillText" },
    { title: "钢材类别", key: "steelProductText" },
    { title: "钢材牌号", key: "steelGradeText" },
    { title: "厚度(单位/mm)", key: "thickness" },
    { title: "宽度(单位/mm)", key: "width" },
    { title: "长度(单位/mm)", key: "length" },
    { title: "型材描述", key: "profileTips" },
]
const fetchData = () => {
    loading.value = true
    getWmsgoods(form).then(res => {
        list.value = res.data.items
        form.itemCount = res.data.totalCount
        active.value = false
    }).finally(() => loading.value = false)
}
const form: paginationType & wmsgoodsReqType = reactive({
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
// form
const steelMillOptions = ref([])
const searchSteelMill = (query?: any) => {
    loading.value = true
    getSteelmillList(query).then(res => {
        steelMillOptions.value = res.data.items
    }).finally(() =>
        loading.value = false
    )
}
const steelProductOptions = ref([])
const searchSteelProdOptions = () => {
    loading.value = true
    steelproductidAndTextList().then(res => {
        steelProductOptions.value = res.data
    }).finally(() =>
        loading.value = false
    )
}
const steelGradeOptions = ref([])
const searchSteelGradeOptions = (query?: any) => {
    loading.value = true
    return new Promise((resolve) => {
        getSteelgradeList(query).then(res => {
            steelGradeOptions.value = res.data.items
            resolve(1)
        }).finally(() => {
            loading.value = false
        })
    })
}
</script>
