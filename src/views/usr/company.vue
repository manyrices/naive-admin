<template>
  <div>
    <n-space vertical style="width: 1000px">
      <n-button v-auth="'/company/add'" size="small" type="info" :loading="btnLoading" @click="openModal()">
        <template #icon>
          <Icon icon="material-symbols:add" />
        </template>
        新增公司
      </n-button>
      <n-data-table remote children-key="items" :single-line="false" :columns="columns" :data="data" :loading="loading"
        :row-key="(row: companyInfo) => row.id" />
    </n-space>
    <n-modal v-model:show="showModal" :mask-closable="false">
      <n-card :title="modalTitle" style="width: 600px" :segmented="{
        content: true,
        footer: 'soft',
      }">
        <n-form ref="formRef" :model="model" :rules="rules" label-placement="left" label-width="auto">
          <n-form-item label="公司简称" path="shortName">
            <n-input placeholder="请输入公司简称" v-model:value="model.shortName"></n-input>
          </n-form-item>
          <n-form-item label="公司全称" path="name">
            <n-input placeholder="请输入公司全称" v-model:value="model.name"></n-input>
          </n-form-item>
          <n-form-item label="所属公司" path="pid">
            <n-tree-select placeholder="请选择所属公司 / 集团公司不用选择" key-field="id" label-field="name" children-field="items"
              :options="companyOptions" clearable v-model:value="model.pid" />
          </n-form-item>
          <n-form-item label="是否启用" path="status">
            <n-radio-group v-model:value="model.status">
              <n-radio :value="1">启用</n-radio>
              <n-radio :value="0">禁用</n-radio>
            </n-radio-group>
          </n-form-item>
          <n-form-item label="备注" path="tips">
            <n-input type="textarea" placeholder="备注" v-model:value="model.tips"></n-input>
          </n-form-item>
        </n-form>
        <template #action>
          <n-space>
            <n-button @click="showModal = false">取消</n-button>
            <n-button type="info" :loading="btnLoading" @click="submit()">提交</n-button>
          </n-space>
        </template>
      </n-card>
    </n-modal>
  </div>
</template>

<script lang="ts" setup>
defineOptions({
  name: "/company"
})
import { Icon } from "@iconify/vue";
import {
  companyDel,
  companySave,
  companyList,
  type companyInfo,
  Company,
} from "@/api/usr/company";
import { h } from "vue";
import { authPermission } from "@/directive/auth";
import {
  NButton,
  NButtonGroup,
  NTag,
  useThemeVars,
  type FormInst,
} from "naive-ui";
import { onMounted, ref } from "vue";

// 初始化数据
const loading = ref(false);
const btnLoading = ref(false);
let data = ref<companyInfo[] | any[]>([]);
const fetchData = () => {
  loading.value = true;
  companyList().then((res) => {
    data.value = res.data as companyInfo[];
    loading.value = false;
  });
};
onMounted(() => {
  fetchData();
});
// 模态窗
const formRef = ref<FormInst | null>(null);
const showModal = ref(false);
const modalTitle = ref("新增公司");
const model = ref<companyInfo>(new Company());
const rules = {
  shortName: { required: true, message: "请输入公司简称" },
  name: { required: true, message: "请输入公司全称" },
};
let companyOptions = ref<companyInfo[] | any[]>([]);
const openModal = (value: companyInfo = new Company()) => {
  modalTitle.value = value.id ? '编辑公司' : '新增公司'
  model.value = value;
  btnLoading.value = true;
  companyList().then((res) => {
    companyOptions.value = res.data as companyInfo[];
    showModal.value = true;
  }).finally(() => {
    btnLoading.value = false;
  });
};
const submit = () => {
  formRef.value?.validate((errors) => {
    if (!errors) {
      btnLoading.value = true;
      companySave(model.value)
        .then((res) => {
          window.$message.success("提交成功");
          showModal.value = false;
          fetchData();
        })
        .finally(() => {
          btnLoading.value = false;
        });
    }
  });
};
// 表格
const edit = (row: companyInfo) => {
  model.value = row;
  openModal(row);
};
const del = (row: companyInfo) => {
  window.$dialog.warning({
    title: "提示",
    content: "确认删除该记录？",
    positiveText: "确定",
    onPositiveClick: () => {
      loading.value = true;
      companyDel(row.id!)
        .then(() => {
          window.$message.success("删除成功");
        })
        .finally(() => {
          loading.value = false;
        });
    },
  });
};
// 表格渲染
const statusTag = (row: companyInfo) => {
  return h(
    NTag,
    {
      type: row.status ? "primary" : "error",
      bordered: false,
      size: "small",
    },
    {
      default: () => (row.status ? "已启用" : "已禁用"),
    }
  );
};
const editButton = (row: companyInfo) => {
  return h(
    NButton,
    {
      loading: btnLoading.value,
      disabled: !authPermission.auth("/company/edit"),
      renderIcon: () => h(Icon, { icon: "material-symbols:edit-outline" }),
      style: { color: useThemeVars().value.infoColor },
      onClick: () => edit(row),
    },
    {
      default: () => "编辑",
    }
  );
};
const delButton = (row: companyInfo) => {
  return h(
    NButton,
    {
      disabled: !authPermission.auth("/company/delete"),
      renderIcon: () =>
        h(Icon, { icon: "material-symbols:delete-outline-rounded" }),
      style: { color: useThemeVars().value.errorColor },
      onClick: () => del(row),
    },
    {
      default: () => "删除",
    }
  );
};
const optionsButton = (row: companyInfo) =>
  h(NButtonGroup, () => [editButton(row), delButton(row)]);

const columns = [
  { title: "公司简称", key: "shortName" },
  { title: "公司全称", key: "name" },
  {
    title: "状态",
    key: "status",
    render(row: companyInfo) {
      return statusTag(row);
    },
  },
  {
    title: "操作",
    key: "options",
    width: "120",
    render(row: companyInfo) {
      return h(optionsButton(row));
    },
  },
];
</script>
