<template>
    <div>
        <n-space vertical>
            <n-button type="info" @click="openDraw"><template #icon>
                <Icon icon="material-symbols:search" />
            </template>搜索条件</n-button>
    
            <n-data-table remote :single-line="false" :columns="columns" :data="list" :loading="loading" :pagination="form"
                :row-key="(row: goodsInfo) => row.id" :form="form" />
        </n-space>
        <n-drawer :mask-closable="false"  v-model:show="active" :width="500" placement="left">
            <n-drawer-content title="搜索条件" closable>
                <n-form :model="form" label-placement="left" label-width="auto">
                    <n-form-item path="steelMill" label="钢厂">
                        <n-select label-field="name" value-field="id" v-model:value="form.steelMill" filterable
                            placeholder="搜索钢厂" :options="steelMillOptions" :loading="loading" clearable />
                    </n-form-item>
                    <n-form-item path="steelProduct" label="钢材类别">
                        <n-select label-field="text" multiple value-field="id" v-model:value="form.steelProduct"
                            filterable placeholder="搜索钢材类别" :options="steelProductOptions" :loading="loading" clearable
                         />
                    </n-form-item>
                    <n-form-item path="steelGrade" label="钢材牌号">
                        <n-select label-field="name" multiple value-field="id" v-model:value="form.steelGrade"
                            filterable placeholder="搜索钢材牌号" :options="steelGradeOptions" :loading="loading" clearable
                         />
                    </n-form-item>
                    <n-form-item path="tick" label="厚度">
                        <n-input-group>
                            <n-input-number placeholder="最小厚度" v-model="form.minThickness" :style="{ width: '33%' }" />
                            <n-input-number placeholder="最大厚度" v-model="form.maxThickness" :style="{ width: '33%' }" />
                        </n-input-group>
                    </n-form-item>
                    <n-form-item path="tick" label="宽度">
                        <n-input-group>
                            <n-input-number placeholder="最小宽度" v-model="form.minWidth" :style="{ width: '33%' }" />
                            <n-input-number placeholder="最大宽度" v-model="form.maxWidth" :style="{ width: '33%' }" />
                        </n-input-group>
                    </n-form-item>
                    <n-form-item path="tick" label="长度">
                        <n-input-group>
                            <n-input-number placeholder="最小长度" v-model="form.minLength" :style="{ width: '33%' }" />
                            <n-input-number placeholder="最大长度" v-model="form.maxLength" :style="{ width: '33%' }" />
                        </n-input-group>
                    </n-form-item>
                    <n-button :loading="loading" block type="primary" attr-type="submit"
                        @click="form.onUpdatePageSize!(7)">

                        搜 索
                    </n-button>
                </n-form>
            </n-drawer-content>
        </n-drawer>


    </div>
</template>

<script lang="ts" setup>
defineOptions({
    name: '/wmsgoods'
})
import { reactive, ref } from 'vue';
import { getSteelmillList } from '@/api/whse/steelmill.ts'
import { steelproductidAndTextList } from '@/api/whse/steelproduct';
import { getWmsgoods } from '@/api/whse/wmsgood';
import { getSteelgradeList } from '@/api/whse/steelgrade';
import { Icon } from '@iconify/vue';

const loading = ref(false)
const active = ref(false)
const openDraw = () => {
    active.value = true
    searchSteelMill()
    searchSteelGradeOptions()
    searchSteelProdOptions()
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
const searchSteelMill = () => {
    loading.value = true
    getSteelmillList().then(res => {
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
const searchSteelGradeOptions = () => {
    loading.value = true
    getSteelgradeList().then(res => {
        steelGradeOptions.value = res.data.items
    }).finally(() =>
        loading.value = false
    )
}
</script>
