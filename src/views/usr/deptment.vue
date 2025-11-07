<template>
  <div>
    <n-space>
      <n-spin :show="companyLoading">
        <n-card hoverable style="min-height: 500px" title="请选择公司:" :segmented="{
          content: true,
        }">
          <n-space vertical>
            <n-input v-model:value="companyPattern" placeholder="搜索" />
            <n-tree block-line :pattern="companyPattern" :data="companyData" key-field="id" label-field="name"
              children-field="items" :node-props="handlerCompany" />
          </n-space>
        </n-card>
      </n-spin>
      <n-data-table remote children-key="items" :single-line="false" :columns="columns" :data="deptData"
        :loading="deptLoading" :row-key="(row: deptInfo) => row.id" />
    </n-space>
    <n-modal v-model:show="modal" :mask-closable="false">
      <n-card :title="model.id ? '编辑部门' : '新增部门'" style="width: 600px" :segmented="{ content: true }">
        <n-form ref="formRef" :model="model" :rules="rules" label-placement="left" label-width="auto">
          <n-form-item label="部门简称" path="simpleName">
            <n-input placeholder="请输入请输入部门简称" v-model:value="model.simpleName" />
          </n-form-item>
          <n-form-item label="部门全称" path="fullName">
            <n-input placeholder="请输入请输入部门全称" v-model:value="model.fullName" />
          </n-form-item>
          <n-form-item label="是否启用" path="status">
            <n-radio-group v-model:value="model.status">
              <n-radio :value="1">启用</n-radio>
              <n-radio :value="0">禁用</n-radio>
            </n-radio-group>
          </n-form-item>
          <n-form-item label="排序" path="ordinal">
            <n-input-number :min="0" v-model:value="model.ordinal" placeholder="排序" />
          </n-form-item>
          <n-form-item label="所属公司" path="companyId">
            <n-tree-select placeholder="请选择所属公司" key-field="id" label-field="name" children-field="items"
              :options="companyData" clearable v-model:value="model.companyId"
              @update:value="(value: number) => getDept(value)" />
          </n-form-item>
          <n-form-item label="所属部门" path="deptId">
            <n-tree-select placeholder="请选择所属部门/顶级部门无需选择" key-field="id" label-field="fullName" children-field="items"
              :options="deptOptions" clearable v-model:value="model.pid" />
          </n-form-item>
          <n-form-item label="备注" path="tips">
            <n-input type="textarea" placeholder="备注" v-model:value="model.tips"></n-input>
          </n-form-item>
        </n-form>
        <template #action>
          <n-space>
            <n-button @click="modal = false">取消</n-button>
            <n-button type="info" :loading="loading" @click="submit">提交</n-button>
          </n-space>
        </template>
      </n-card>
    </n-modal>
  </div>
</template>

<script lang="ts" setup>
defineOptions({
  name: "/dept"
})
import { type companyInfo, companyList } from "@/api/usr/company";
import { Dept, type deptInfo, deptList, deptSave, deptDel } from "@/api/usr/dept";
import { authPermission } from "@/directive/auth";
import { recursion } from "@/utils";
import { Icon } from "@iconify/vue";
import {
  type FormInst,
  NButton,
  NButtonGroup,
  NTag,
  useThemeVars,
} from "naive-ui";
import { ref, h, onMounted } from "vue";

const loading = ref(false);
// 公司树
const companyLoading = ref(false);
const companyPattern = ref("");
let companyData = ref<companyInfo[]>([]);
onMounted(() => {
  companyLoading.value = true;
  companyList().then((res) => {
    companyData.value = res.data;
    companyLoading.value = false;
  });
});
const fetchData = (companyId: number) => {
  deptLoading.value = true;
  deptList(companyId).then((res) => {
    deptData.value = res.data;
    deptLoading.value = false;
  });
};
const handlerCompany = ({ option }: { option: companyInfo }) => {
  return {
    onClick() {
      fetchData(option.id as number);
    },
  };
};
// 表格
const deptLoading = ref(false);
let deptData = ref<deptInfo[]>([]);
const editButton = (row: deptInfo) => {
  return h(
    NButton,
    {
      loading: loading.value,
      disabled: !authPermission.auth("/dept/edit"),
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
const delButton = (row: deptInfo) => {
  return h(
    NButton,
    {
      disabled: !authPermission.auth("/dept/delete"),
      renderIcon: () =>
        h(Icon, { icon: "material-symbols:delete-outline-rounded" }),
      style: { color: useThemeVars().value.errorColor },
      onClick: () => {
        window.$dialog.warning({
          title: "提示",
          content: "确认删除该记录？",
          positiveText: "确定",
          onPositiveClick: () => {
            loading.value = true;
            deptDel(model.value.id as number).then(() => {
              window.$message.success('删除成功')
              fetchData(model.value.id as number)
            }).finally(() => {
              loading.value = false
            })
          },
        });
      },
    },
    {
      default: () => "删除",
    }
  );
};
const optionsButton = (row: deptInfo) =>
  h(NButtonGroup, () => [editButton(row), delButton(row)]);
const columns = [
  {
    width: 220,
    key: "simpleName",
    title() {
      return h(
        "div",
        {
          style:
            "display:flex;align-items:center;justify-content:space-between;",
        },
        [
          "部门简称",
          h(
            NButton,
            {
              disabled: !authPermission.auth("/dept/add"),
              onClick: () => openModal(),
              size: "small",
              type: "info",
              loading: loading.value,
            },
            {
              icon: () => h(Icon, { icon: "material-symbols:add" }),
              default: () => "新增部门",
            }
          ),
        ]
      );
    },
  },
  { title: "部门全称", key: "fullName" },
  {
    title: "状态",
    key: "status",
    render(row: deptInfo) {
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
    },
  },
  { title: "顺序", key: "ordinal" },
  {
    title: "操作",
    key: "options",
    width: "220",
    render(row: deptInfo) {
      return h(optionsButton(row));
    },
  },
];
// modal
const modal = ref(false);
const model = ref<deptInfo>(new Dept());
const formRef = ref<FormInst | null>(null);
const deptOptions = ref<deptInfo[]>([]);
const rules = {
  simpleName: { required: true, message: "请输入部门简称" },
  fullName: { required: true, message: "请输入部门全称" },
  companyId: { required: true, message: "请选择所属公司" },
};
const openModal = (val: deptInfo = new Dept()) => {
  const { id, companyId } = val
  if (id) {
    loading.value = true;
    deptList(companyId).then((res) => {
      deptOptions.value = res.data;
      loading.value = false;
      model.value = val;
      modal.value = true;
    });
  } else {
    model.value = val;
    modal.value = true;
  }
};
const getDept = (companyId: number) => {
  loading.value = true;
  deptList(companyId).then((res) => {
    deptOptions.value = res.data;
    loading.value = false;
  });
};
const submit = () => {
  formRef.value?.validate((errors) => {
    if (!errors) {
      loading.value = true;
      deptSave(model.value)
        .then((res) => {
          window.$message.success("提交成功");
          modal.value = false;
          fetchData(model.value.companyId);
        })
        .finally(() => {
          loading.value = false;
        });
    }
  });
};
</script>
