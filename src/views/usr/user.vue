<template>
  <div>
    <n-space vertical style="width: auto">
      <n-button v-auth="'/user/add'" size="small" type="info" @click="openModal()">
        <template #icon>
          <Icon icon="material-symbols:add" />
        </template>
        新增用户
      </n-button>
      <n-data-table remote :single-line="false" :columns="columns" :data="data" :loading="loading"
        :row-key="(row: userInfo) => row.id" :pagination="pagination" />
    </n-space>
    <n-modal v-model:show="modal" :mask-closable="false">
      <n-card :title="model.id ? '编辑用户' : '新增用户'" style="width: 600px" :segmented="{ content: true }">
        <template #header-extra>
          <n-button v-if="model.id" size="small" strong secondary type="warning" @click="resetPwd" :loading="loading">
            <template #icon>
              <Icon icon="mdi:password-reset" />
            </template>
            重置密码
          </n-button>
        </template>
        <n-form ref="formRef" :model="model" :rules="rules" label-placement="left" label-width="auto">
          <n-form-item label="账号" path="phone">
            <n-input v-model:value="model.phone" disabled placeholder=" "></n-input>
          </n-form-item>
          <n-form-item label="姓名" path="name">
            <n-input v-model:value="model.name" placeholder="请输入姓名"></n-input>
          </n-form-item>
          <n-form-item label="电话号码" path="phone">
            <n-input v-model:value="model.phone" placeholder="请输入电话号码"></n-input>
          </n-form-item>
          <n-form-item label="性别" path="sex">
            <n-radio-group v-model:value="model.sex">
              <n-radio value="男">男</n-radio>
              <n-radio value="女">女</n-radio>
            </n-radio-group>
          </n-form-item>
          <n-form-item label="邮箱" path="email">
            <n-input v-model:value="model.email" placeholder="请输入邮箱"></n-input>
          </n-form-item>
          <n-form-item label="生日" path="birthday">
            <n-date-picker v-model:formatted-value="model.birthday" value-format="yyyy-MM-dd" type="date"
              placeholder="请选择日期" />
          </n-form-item>
          <n-form-item label="是否启用" path="status">
            <n-radio-group v-model:value="model.status">
              <n-radio :value="1">启用</n-radio>
              <n-radio :value="0">禁用</n-radio>
            </n-radio-group>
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
  name: '/user'
})
import { userSave, type userInfo, userList, userDel, User, userResetPwd } from "@/api/usr/usr";
import { authPermission } from "@/directive/auth";
import { recursion } from "@/utils";
import { Icon } from "@iconify/vue";
import {
  type FormInst,
  type FormItemRule,
  NButton,
  NButtonGroup,
  NTag,
  useThemeVars,
} from "naive-ui";
import { ref, reactive, h, onMounted } from "vue";

// 初始化数据
const loading = ref(false);
onMounted(() => {
  fetchData();
});
// modal
const formRef = ref<FormInst | null>(null);
const modal = ref(false);
const model = ref<userInfo>(new User());
const rules = {
  name: { required: true, message: "请输入用户姓名" },
  sex: { required: true, message: "请选择性别" },
  birthday: { required: true, message: "请选择用户生日" },
  email: {
    required: true,
    validator(rule: FormItemRule, value: string) {
      if (!value) {
        return new Error("请输入用户邮箱");
      } else if (
        !/^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(value)
      ) {
        return new Error("请输入正确的邮箱");
      }
      return true;
    },
    trigger: ["input", "blur"],
  },
  phone: {
    required: true,
    validator(rule: FormItemRule, value: string) {
      if (!value) {
        return new Error("请输入用户手机号码");
      } else if (
        !/^1(3\d|4[5-9]|5[0-35-9]|6[567]|7[0-8]|8\d|9[0-35-9])\d{8}$/.test(
          value
        )
      ) {
        return new Error("请输入正确的手机号码");
      }
      return true;
    },
    trigger: ["input", "blur"],
  },
};
const openModal = (val: userInfo = new User()) => {
  model.value = val;
  modal.value = true;
};
const submit = () => {
  formRef.value?.validate((errors) => {
    if (!errors) {
      loading.value = true;
      userSave(model.value)
        .then((res) => {
          window.$message.success("提交成功");
          modal.value = false;
          fetchData();
        })
        .finally(() => {
          loading.value = false;
        });
    }
  });
};
const resetPwd = () => {
  loading.value = true
  userResetPwd(model.value.id!).then(() => {
    window.$message.success('密码重置成功')
  }).finally(() => {
    loading.value = false
  })
}
// 表格
let data = ref<userInfo[]>([]);
const pagination = reactive({
  page: 1,
  pageSize: 7,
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
const fetchData = () => {
  loading.value = true;
  userList({
    pageIndex: pagination.page,
    pageSize: pagination.pageSize,
  })
    .then((res) => {
      data.value = res.data.items;
      pagination.itemCount = res.data.totalCount;
    })
    .finally(() => {
      loading.value = false;
    });
};
const editButton = (row: userInfo) => {
  return h(
    NButton,
    {
      loading: loading.value,
      disabled: !authPermission.auth("/user/edit"),
      renderIcon: () => h(Icon, { icon: "material-symbols:edit-outline" }),
      style: { color: useThemeVars().value.infoColor },
      onClick: () => {
        const shadow = recursion(row);
        shadow.birthday = shadow.birthday?.split(" ")[0];
        openModal(shadow);
      },
    },
    {
      default: () => "编辑",
    }
  );
};
const delButton = (row: userInfo) => {
  return h(
    NButton,
    {
      disabled: !authPermission.auth("/user/delete"),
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
            userDel(row.id!)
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
const optionsButton = (row: userInfo) =>
  h(NButtonGroup, () => [editButton(row), delButton(row)]);
const columns = [
  { title: "账号", key: "account" },
  { title: "姓名", key: "name" },
  { title: "性别", key: "sex" },
  { title: "邮箱", key: "email" },
  { title: "电话", key: "phone" },
  {
    title: "状态",
    key: "status",
    render(row: userInfo) {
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
  {
    title: "操作",
    key: "options",
    width: "120",
    render(row: userInfo) {
      return h(optionsButton(row));
    },
  },
];
</script>
