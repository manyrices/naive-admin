<template>
  <div>
    <n-space vertical>
      <n-space>
        <n-input type="text" placeholder="部门名称" v-model:value="pagination.dept" clearable></n-input>
        <n-input type="text" placeholder="职位名称" v-model:value="pagination.post" clearable></n-input>
        <n-input type="text" placeholder="用户名称" v-model:value="pagination.name" clearable></n-input>
        <n-button type="success" @click="search">
          <template #icon>
            <Icon icon="material-symbols:search" />
          </template>
          搜索
        </n-button>
      </n-space>
      <n-button v-auth="'/employee/add'" size="small" type="info" :loading="loading" @click="openModal()">
        <template #icon>
          <Icon icon="material-symbols:add" />
        </template>
        新增职员
      </n-button>
      <n-data-table remote :single-line="false" :columns="columns" :data="tableData" :loading="tableLoading"
        :row-key="(row: employeeInfo) => row.id" :pagination="pagination" />
    </n-space>
    <n-modal v-model:show="showModal" :mask-closable="false">
      <div :style="`padding:10px;background-color:${useThemeVars().value.baseColor};`">
        <n-space>
          <n-card v-if="!model.id" hoverable style="min-height: 696px; width: 200px" title="请选择新用户:" :segmented="{
            content: true,
          }">
            <n-menu :on-update:value="(key: number) => model.userId = key" key-field="id" label-field="name"
              :options="newEmpList" style="width: 100%" />
          </n-card>
          <n-card :bordered="false" style="width: 500px" :title="model.id ? '编辑职员' : undefined" :segmented="{
            content: !!model.id,
          }">
            <n-form :disabled="model.userId === 0" ref="formRef" :model="model" :rules="rules" label-placement="left"
              label-width="auto">
              <n-form-item label="所属公司" path="companyId">
                <n-tree-select placeholder="请选择所属公司" key-field="id" label-field="name" children-field="items"
                  :options="companyData" clearable v-model:value="model.companyId"
                  @update:value="(value: number) => handlerTreeSelect(value, 'company')" />
              </n-form-item>
              <n-form-item label="所属部门" path="deptId">
                <n-tree-select placeholder="请选择所属部门" key-field="id" label-field="fullName" children-field="items"
                  :options="deptData" clearable v-model:value="model.deptId"
                  @update:value="(value: number) => handlerTreeSelect(value, 'dept')" />
              </n-form-item>
              <n-form-item label="职位" path="postId">
                <n-tree-select placeholder="请选择所属部门" key-field="id" label-field="fullName" children-field="items"
                  :options="postData" clearable v-model:value="model.postId" />
              </n-form-item>
              <n-form-item label="职位类型" path="roleId">
                <n-select value-field="id" label-field="name" v-model:value="model.roleId" :options="empRolesData"
                  placeholder="请选择职位类型" />
              </n-form-item>
              <n-form-item label="工号" path="jobNumber">
                <n-input v-model:value="model.jobNumber" type="text" placeholder="请输入工号" />
              </n-form-item>
              <n-form-item label="试用期" path="trialPeriod">
                <n-input-number :min="0" v-model:value="model.trialPeriod" placeholder="请输入试用期" />
              </n-form-item>
              <n-form-item label="入职日期" path="dateJoined">
                <n-date-picker v-model:formatted-value="model.dateJoined" value-format="yyyy-MM-dd" type="date"
                  placeholder="请选择入职日期" />
              </n-form-item>
              <n-form-item label="离职日期" path="dataLeft">
                <n-date-picker :disabled="model.jobStatus !== jobStatusEnum.dismissed"
                  v-model:formatted-value="model.dateLeft" value-format="yyyy-MM-dd" type="date" placeholder="请选择离职日期" />
              </n-form-item>
              <n-form-item label="就职状态" path="jobStatus">
                <n-radio-group v-model:value="model.jobStatus" name="radiogroup">
                  <n-space>
                    <n-radio :value="jobStatusEnum.probation">试用期</n-radio>
                    <n-radio :value="jobStatusEnum.staff">正式员工</n-radio>
                    <n-radio :value="jobStatusEnum.resigned">离职</n-radio>
                    <n-radio :value="jobStatusEnum.dismissed">辞退</n-radio>
                  </n-space>
                </n-radio-group>
              </n-form-item>
              <n-form-item label="是否启用" path="status">
                <n-radio-group v-model:value="model.status">
                  <n-radio :value="employeeStatusEnum.enable">启用</n-radio>
                  <n-radio :value="employeeStatusEnum.disable">禁用</n-radio>
                </n-radio-group>
              </n-form-item>
            </n-form>
            <template #action>
              <n-space>
                <n-button @click="showModal = false">取消</n-button>
                <n-button type="info" :loading="loading" @click="submit">提交</n-button>
              </n-space>
            </template>
          </n-card>
        </n-space>
      </div>
    </n-modal>
  </div>
</template>

<script lang="ts" setup>
defineOptions({
  name: "/employee"
})
import { ref, h, reactive, onMounted } from "vue";
import { type userInfo, userWithOutCompany } from "@/api/usr/usr";
import {
  employeeSave,
  employeeDel,
  type employeeInfo,
  Employee,
  employeeStatusEnum,
  type employeeRolesInfo,
  employeeRolesList,
  jobStatusEnum,
  employeeList,
} from "@/api/usr/employee";
import { type companyInfo, companyList } from "@/api/usr/company";
import { Dept, type deptInfo, deptList } from "@/api/usr/dept";
import { Post, type postInfo, postList } from "@/api/usr/post";
import {
  type FormInst,
  NButton,
  NButtonGroup,
  NTag,
  useThemeVars,
} from "naive-ui";
import { authPermission } from "@/directive/auth";
import { Icon } from "@iconify/vue";
import { recursion } from "@/utils";

// modal
const formRef = ref<FormInst | null>(null);
const showModal = ref(false);
const loading = ref(false);
const newEmpList = ref<userInfo[]>([]);
const companyData = ref<companyInfo[]>([]);
const empRolesData = ref<employeeRolesInfo[]>([]);
const model = ref<employeeInfo>(new Employee());
const rules = {
  companyId: { required: true, message: "请选择公司" },
  deptId: { required: true, message: "请选择部门" },
  postId: { required: true, message: "请选择职位" },
  roleId: { required: true, message: "请选择职位类型" },
  jobNumber: { required: true, message: "请输入工号" },
  trialPeriod: { required: true, message: "请输入试用期" },
  dateJoined: { required: true, message: "请选择入职日期" },
  // dateLeft: { required: true, message: '请选择离职日期'},
  jobStatus: { required: true, message: "请选择就职状态" },
  status: { required: true, message: "请选择账户状态" },
};
const deptData = ref<deptInfo[]>([]);
const postData = ref<postInfo[]>([]);
const openModal = async (employee: employeeInfo = new Employee()) => {
  model.value = employee;
  loading.value = true;
  if (model.value.userId === 0) {
    newEmpList.value = (
      await userWithOutCompany({ pageIndex: 1, pageSize: 10 })
    ).data.items;
  } else {
    const deptTmp = new Dept();
    deptTmp.id = employee.deptId;
    deptTmp.fullName = employee.deptName as string;
    deptData.value = [deptTmp];
    const postTmp = new Post();
    postTmp.id = employee.postId;
    postTmp.fullName = employee.postName as string;
    postData.value = [postTmp];
  }
  companyData.value = (await companyList()).data;
  empRolesData.value = (await employeeRolesList()).data;
  loading.value = false;
  showModal.value = true;
};
const handlerTreeSelect = (value: number, field: string) => {
  loading.value = true;
  switch (field) {
    case "company":
      deptList(value)
        .then((res) => {
          deptData.value = res.data;
        })
        .finally(() => {
          loading.value = false;
        });
      break;
    case "dept":
      postList(value)
        .then((res) => {
          postData.value = res.data;
        })
        .finally(() => {
          loading.value = false;
        });
      break;
  }
};
const submit = () => {
  formRef.value?.validate((errors) => {
    if (!errors) {
      loading.value = true;
      employeeSave(model.value)
        .then((res) => {
          window.$message.success("提交成功");
          loading.value = false;
          showModal.value = false;
          fetchData();
        })
        .finally(() => {
          loading.value = false;
        });
    }
  });
};
// 职员列表
const tableLoading = ref(false);
const tableData = ref<employeeInfo[]>([]);
const fetchData = () => {
  tableLoading.value = true;
  const { page, pageSize, company, dept, post, name } = pagination
  employeeList({
    pageIndex: page,
    pageSize,
    company,
    dept,
    post,
    name
  }).then((res) => {
    tableData.value = res.data.items;
    pagination.itemCount = res.data.totalCount;
    tableLoading.value = false;
  });
};
onMounted(() => {
  fetchData();
});
const search = () => {
  pagination.page = 1;
  fetchData();
};
const pagination = reactive({
  page: 1,
  pageSize: 7,
  company: "",
  dept: "",
  post: "",
  name: "",
  itemCount: 0,
  showSizePicker: true,
  pageSizes: [3, 5, 7],
  onChange: (page: number) => {
    pagination.page = page;
    fetchData();
  },
  onUpdatePageSize: (pageSize: number) => {
    pagination.pageSize = pageSize;
    pagination.page = 1;
    fetchData();
  },
});

const editButton = (row: employeeInfo) => {
  return h(
    NButton,
    {
      loading: loading.value,
      disabled: !authPermission.auth("/employee/edit"),
      renderIcon: () => h(Icon, { icon: "material-symbols:edit-outline" }),
      style: { color: useThemeVars().value.infoColor },
      onClick: () => {
        const shadow = recursion(row);
        shadow.dateJoined = shadow.dateJoined?.split(" ")[0];
        shadow.dateLeft = shadow.dateLeft?.split(" ")[0];
        openModal(shadow);
      },
    },
    {
      default: () => "编辑",
    }
  );
};
const delButton = (row: employeeInfo) => {
  return h(
    NButton,
    {
      disabled: !authPermission.auth("/employee/delete"),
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
            employeeDel(row.id!)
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
const optionsButton = (row: employeeInfo) =>
  h(NButtonGroup, () => [editButton(row), delButton(row)]);

const statusOptioins = [
  { type: "info", text: "试用期" },
  { type: "success", text: "正式员工" },
  { type: "", text: "离职" },
  { type: "error", text: "辞退" },
];
const columns = [
  { title: "公司", key: "companyName" },
  { title: "部门", key: "deptName" },
  { title: "职位", key: "postName" },
  { title: "姓名", key: "userName" },
  { title: "工号", key: "jobNumber" },
  {
    title: "就职状态",
    key: "jobStatus",
    render(row: employeeInfo) {
      return h(
        // @ts-ignore
        NTag,
        {
          // @ts-ignore
          type: statusOptioins[row.jobStatus].type,
          bordered: false,
          size: "small",
        },
        {
          // @ts-ignore
          default: () => statusOptioins[row.jobStatus].text,
        }
      );
    },
  },
  { title: "试用期", key: "trialPeriod" },
  { title: "入职日期", key: "dateJoined" },
  { title: "离职日期", key: "dateLeft" },
  {
    title: "状态", key: "status", render(row: employeeInfo) {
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
    }
  },
  {
    title: "操作",
    key: "options",
    width: "120",
    render(row: employeeInfo) {
      return h(optionsButton(row));
    },
  },
];
</script>
