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
      <n-spin :show="deptLoading">
        <n-card hoverable style="min-height: 500px" title="请选择部门:" :segmented="{
          content: true,
        }">
          <n-space vertical>
            <n-input v-model:value="deptPattern" placeholder="搜索" />
            <n-tree block-line :show-irrelevant-nodes="true" :pattern="deptPattern" :data="deptData" key-field="id"
              label-field="fullName" children-field="items" :node-props="handlerDept" />
          </n-space>
        </n-card>
      </n-spin>
      <n-data-table remote children-key="items" :single-line="false" :columns="columns" :data="postData"
        :loading="postLoading" :row-key="(row: postInfo) => row.id" />
    </n-space>
    <n-modal v-model:show="postModal" :mask-closable="false">
      <n-card :title="postmodalTitle" style="width: 600px" :segmented="{ content: true }">
        <n-form ref="postformref" :model="postForm" :rules="postRules" label-placement="left" label-width="auto">
          <n-form-item label="职位名称" path="fullName">
            <n-input placeholder="请输入请输入职位名称" v-model:value="postForm.fullName"></n-input>
          </n-form-item>
          <n-form-item label="所属公司" path="companyId">
            <n-tree-select placeholder="请选择所属公司" key-field="id" label-field="name" children-field="items"
              :options="companyData" clearable v-model:value="postForm.companyId" @update:value="handleFormCompany" />
          </n-form-item>
          <n-form-item label="所属部门" path="deptId">
            <n-tree-select placeholder="请选择所属部门" key-field="id" label-field="fullName" children-field="items"
              :options="formDeptOptions" clearable v-model:value="postForm.deptId" />
          </n-form-item>
          <n-form-item label="是否启用" path="status">
            <n-radio-group v-model:value="postForm.status">
              <n-radio :value="1">启用</n-radio>
              <n-radio :value="0">禁用</n-radio>
            </n-radio-group>
          </n-form-item>
          <n-form-item label="备注" path="tips">
            <n-input type="textarea" placeholder="备注" v-model:value="postForm.tips"></n-input>
          </n-form-item>
        </n-form>
        <template #action>
          <n-space>
            <n-button @click="postModal = false">取消</n-button>
            <n-button type="info" :loading="btnLoading" @click="postSubmit">提交</n-button>
          </n-space>
        </template>
      </n-card>
    </n-modal>
    <n-modal v-model:show="permissionModal" :mask-closable="false">
      <n-card title="菜单权限操作" style="width: 600px" :segmented="{ content: true }">
        <n-tree cascade checkable :data="menuData" check-strategy="all" :default-checked-keys="permissionData"
          :render-label="renderPrefix" key-field="id" label-field="name" children-field="menuTree"
          :on-update:checked-keys="getChangePermission" />
        <template #action>
          <n-space>
            <n-button @click="permissionModal = false">取消</n-button>
            <n-button type="info" :loading="btnLoading" @click="postMenuSubmit">提交</n-button>
          </n-space>
        </template>
      </n-card>
    </n-modal>
  </div>
</template>

<script lang="ts" setup>
defineOptions({
  name: '/post'
})
import { type companyInfo, companyList } from "@/api/usr/company";
import {
  Post,
  type postInfo,
  postList,
  postSave,
  menuTreeListByPostId,
  PostMenu,
  RowState,
  changeMenus2,
  type postMenuInfo,
} from "@/api/usr/post";
import { authPermission } from "@/directive/auth";


import {
  type FormInst,
  NButton,
  NButtonGroup,
  NTag,
  useThemeVars,
  NSwitch,
} from "naive-ui";
import { ref, onMounted, h } from "vue";
import { type deptInfo, deptList } from "@/api/usr/dept";
import { menuList, type menuInfo } from "@/api/usr/menu";
import { recursion } from "@/utils";
import { Icon } from "@iconify/vue";

const btnLoading = ref(false);
// 公司树 & 部门树
const companyLoading = ref(false);
const deptLoading = ref(false);
const companyPattern = ref("");
const deptPattern = ref("");
let companyData = ref<companyInfo[]>([]);
let deptData = ref<deptInfo[]>([]);
onMounted(() => {
  companyLoading.value = true;
  companyList().then((res) => {
    companyData.value = res.data;
    companyLoading.value = false;
  });
});
const handlerCompany = ({ option }: { option: companyInfo }) => {
  return {
    onClick() {
      deptLoading.value = true;
      deptList(option.id as number).then((res) => {
        deptData.value = res.data;
        deptLoading.value = false;
      });
    },
  };
};
const handlerDept = ({ option }: { option: deptInfo }) => {
  return {
    onClick() {
      postLoading.value = true;
      postList(option.id as number).then((res) => {
        postData.value = res.data;
        postLoading.value = false;
      });
    },
  };
};
// 模态窗 职位管理
const postformref = ref<FormInst | null>(null);
const postForm = ref<postInfo>(new Post());
const postModal = ref(false);
const postmodalTitle = ref("新增职位");
const formDeptOptions = ref<deptInfo[]>([]);
const postRules = {
  fullName: { required: true, message: "请输入职务名称" },
  deptId: { required: true, message: "请选择所属部门" },
  companyId: { required: true, message: "请选择所属公司" },
};
const getFormDeptOptions = (value: number) => {
  btnLoading.value = true;
  deptList(value).then((res) => {
    formDeptOptions.value = res.data;
    btnLoading.value = false;
  });
};
const handleFormCompany = (value: number) => {
  postForm.value.deptId = 0;
  getFormDeptOptions(value);
};
const showPostModal = (value: postInfo = new Post()) => {
  postmodalTitle.value = value.id ? "编辑职务" : "新增职务";
  if (value.companyId) getFormDeptOptions(value.companyId);
  postForm.value = value;
  postModal.value = true;
};
const postSubmit = () => {
  postformref.value?.validate((errors) => {
    if (!errors) {
      btnLoading.value = true;
      postSave(postForm.value).then(() => {
        window.$message.success("提交成功");
        btnLoading.value = false;
        postModal.value = false;
      });
    }
  });
};
// 模态框 权限
const currentPostId = ref(0);
const menuData = ref<menuInfo[]>([]);
const permissionData = ref<number[]>([]);
const permissionModal = ref(false);
const checkData = new Map<number, PostMenu>();
const renderPrefix = ({ option }: { option: menuInfo }) => {
  return h(
    "div",
    {
      style: "display:flex;align-items:center;min-width:",
    },
    [
      h("span", { style: "margin-right:20px" }, `${option.name}`),
      h(
        NSwitch,
        {
          value: option.blocPermission,
          size: "small",
          onUpdateValue: (value: boolean) => {
            if (checkData.has(option.id!)) {
              (checkData.get(option.id!) as PostMenu).blocPermission = value;
            } else {
              const hasPermission = permissionData.value.includes(option.id!);
              if (!hasPermission) {
                return window.$message.warning("请先勾选菜单权限再确定是否启用集团权限");
              } else {
                const data = new PostMenu(option, currentPostId.value)
                data.rowState = RowState.added
                data.setfromBlocPermission = true
                data.blocPermission = value
                checkData.set(option.id!, data)
              }
            }
            option.blocPermission = value;
          },
        },
        {
          checked: () => "集团权限",
          unchecked: () => "集团权限",
        }
      ),
    ]
  );
};
const showPermissionModal = async (value: postInfo) => {
  btnLoading.value = true;
  checkData.clear()
  try {
    menuData.value = (await menuList(value.id as number)).data;
    permissionData.value = (
      await menuTreeListByPostId(value.id as number)
    ).data;
    permissionModal.value = true;
    currentPostId.value = value.id!;
  } catch (err) {
    console.log(err);
  } finally {
    btnLoading.value = false;
  }
};
const tree2list = (tree: menuInfo[], list: menuInfo[] = []) => {
  tree = recursion(tree)
  tree.forEach(val => {
    list?.push(val)
    if (val.menuTree) {
      tree2list(val.menuTree, list)
      delete val.menuTree
    }
  })
  return list
}
const getChangePermission = (
    key: any, option: any,
    meta: { node: menuInfo; action: "check" | "uncheck" }
  ) => {
    const list = tree2list([meta.node]);
    list.forEach((item) => {
      const value = new PostMenu(item, currentPostId.value);
      switch (meta.action) {
        case "check":
          value.rowState = RowState.added;
          break;
        case "uncheck":
          value.rowState = RowState.deleted;
          break;
      }
      const target = checkData.get(item.id!)
      if (target && !target.setfromBlocPermission) {
        checkData.delete(item.id!)
      } else {
        checkData.set(item.id!, value)
      }
    });
  };

const splitMenuSubmit = (result: PostMenu[]) => {
  const list = []
  while (result.length >= 10) {
    const tmplst = []
    for (let i = 1; i <= 10; i++) {
      tmplst.push(result.shift())
    }
    list.push(tmplst)
  }
  list.push(result)
  return list
}
const querySubmit = async () => {
  const ql = splitMenuSubmit(Array.from(checkData.values()))
  for (let list of ql) {
    await changeMenus2(list as postMenuInfo[])
  }
}

const postMenuSubmit = () => {
  const result = Array.from(checkData.values());
  if (result.length > 0) {
    btnLoading.value = true;
    querySubmit()
      .then(() => {
        window.$message.success("提交成功");
        permissionModal.value = false;
      })
      .finally(() => {
        btnLoading.value = false;
      });
  } else {
    permissionModal.value = false;
  }
};
// 表格
const postLoading = ref(false);
let postData = ref<postInfo[] | any[]>([]);
const edit = (row: postInfo) => {
  postForm.value = row;
  showPostModal(row);
};
const statusTag = (row: postInfo) => {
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
const infoButton = (row: postInfo) => {
  return h(
    NButton,
    {
      loading: btnLoading.value,
      disabled: !authPermission.auth("/post/edit"),
      renderIcon: () => h(Icon, { icon: "material-symbols:edit-outline" }),
      style: { color: useThemeVars().value.infoColor },
      onClick: () => edit(row),
    },
    {
      default: () => "详情",
    }
  );
};
const permissionButton = (row: postInfo) => {
  return h(
    NButton,
    {
      loading: btnLoading.value,
      disabled: !authPermission.auth("/post/edit"),
      style: { color: useThemeVars().value.successColor },
      renderIcon: () => h(Icon, { icon: "fluent-mdl2:permissions" }),
      onClick: () => showPermissionModal(row),
    },
    {
      default: () => "权限",
    }
  );
};
const optionsButton = (row: postInfo) =>
  h(NButtonGroup, () => [infoButton(row), permissionButton(row)]);
const columns = [
  {
    width: 220,
    key: "fullName",
    title() {
      return h(
        "div",
        {
          style:
            "display:flex;align-items:center;justify-content:space-between;",
        },
        [
          "职位名称",
          h(
            NButton,
            {
              disabled: !authPermission.auth("/post/add"),
              onClick: () => showPostModal(),
              size: "small",
              type: "info",
              loading: btnLoading.value,
            },
            {
              default: () => "新增职位",
            }
          ),
        ]
      );
    },
  },
  {
    title: "状态",
    key: "status",
    render(row: postInfo) {
      return statusTag(row);
    },
  },
  {
    title: "操作",
    key: "options",
    width: "220",
    render(row: postInfo) {
      return h(optionsButton(row));
    },
  },
];
</script>
