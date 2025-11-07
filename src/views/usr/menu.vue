<template>
  <div>
    <n-space vertical style="max-width: 1000px">
      <n-button v-auth="'/menu/add'" size="small" type="info" @click="openModal()">
        <template #icon>
          <Icon icon="material-symbols:add" />
        </template>
        新增菜单
      </n-button>
      <n-data-table remote children-key="menuTree" :single-line="false" :columns="columns" :data="data" :loading="loading"
        :row-key="(row: menuInfo) => row.id" />
    </n-space>
    <n-modal v-model:show="showModal" :mask-closable="false">
      <n-card :title="model.id ? '编辑菜单' : '新增菜单'" style="width: 600px" :segmented="{
        content: true,
        footer: 'soft',
      }">
        <n-form ref="formRef" :model="model" :rules="rules" label-placement="left" label-width="auto">
          <n-form-item label="菜单名称" path="name">
            <n-input v-model:value="model.name" placeholder="请输入菜单名称"></n-input>
          </n-form-item>
          <n-form-item label="菜单编号" path="code">
            <n-input v-model:value="model.code" placeholder="请输入菜单编号"></n-input>
          </n-form-item>
          <n-form-item label="资源地址" path="url">
            <n-input v-model:value="model.url" placeholder="请输入资源地址"></n-input>
          </n-form-item>
          <n-form-item label="组件" path="component">
            <n-input v-model:value="model.component" placeholder="请输入组件路径"></n-input>
          </n-form-item>
          <n-form-item label="序号" path="ordinal">
            <n-input-number v-model:value="model.ordinal" placeholder="请输入菜单序号"></n-input-number>
          </n-form-item>
          <n-form-item label="图标" path="icon">
            <n-popover :show="showPopover" trigger="manual" style="max-height: 300px">
              <template #trigger>
                <n-input @click="showPopover = !showPopover" type="text" readonly v-model:value="model.icon" placeholder="请选择图标"></n-input>
              </template>
              <iconSelect @selected="(icon: string) => (model.icon = icon) && (showPopover = false)" />
            </n-popover>
          </n-form-item>
          <n-form-item label="父节点" path="pCode">
            <n-tree-select placeholder="请选择父节点/顶级节点不用选择" key-field="id" label-field="name" children-field="menuTree"
              :options="data" v-model:value="model.pCode" />
          </n-form-item>
          <n-form-item label="类型" path="isMenu">
            <n-radio-group v-model:value="model.isMenu">
              <n-radio :value="true">菜单</n-radio>
              <n-radio :value="false">按钮</n-radio>
            </n-radio-group>
          </n-form-item>
          <n-form-item label="是否启用" path="status">
            <n-radio-group v-model:value="model.status">
              <n-radio :value="1">启用</n-radio>
              <n-radio :value="0">禁用</n-radio>
            </n-radio-group>
          </n-form-item>
          <n-form-item label="已有组件" path="isOpen">
            <n-radio-group v-model:value="model.isOpen">
              <n-radio :value="true">是</n-radio>
              <n-radio :value="false">否</n-radio>
            </n-radio-group>
          </n-form-item>
          <n-form-item label="隐藏菜单" path="hidden">
            <n-radio-group v-model:value="model.hidden">
              <n-radio :value="true">是</n-radio>
              <n-radio :value="false">否</n-radio>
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
    </n-modal>
  </div>
</template>

<script lang="ts" setup>
defineOptions({
  name: '/menu'
})
import { type menuInfo, Menu, menuList, menuSave } from '@/api/usr/menu';
import { type FormInst, NButton, NTag, useThemeVars } from 'naive-ui';
import { ref, h, onMounted } from 'vue';
import { Icon } from "@iconify/vue";
import { authPermission } from '@/directive/auth';
import iconSelect from '@/components/iconSelect.vue'
import { recursion } from '@/utils';

// 初始化数据
const showPopover = ref(false)
const loading = ref(false);
let data = ref<menuInfo[] | any[]>([]);
onMounted(() => {
  fetchData()
})
const fetchData = () => {
  loading.value = true
  menuList().then(res => {
    data.value = res.data
  }).finally(() => {
    loading.value = false
  })
}
// modal
const formRef = ref<FormInst | null>(null);
const showModal = ref(false)
const model = ref<menuInfo>(new Menu())
const rules = {
  name: { required: true, message: '请输入菜单名称' },
  code: { required: true, message: '请输入菜单编号' },
  url: { required: true, message: '请输入资源地址' },
  ordinal: { required: true, message: '请输入菜单序号' },
  isMenu: { required: true, message: '请选择类型' },
}
const openModal = (value: menuInfo = new Menu()) => {
  model.value = recursion(value)
  showModal.value = true
}
const submit = () => {
  formRef.value?.validate((errors) => {
    if (!errors) {
      loading.value = true
      menuSave(model.value).then(res => {
        window.$message.success('提交成功')
        showModal.value = false
        fetchData()
      }).finally(() => {
        loading.value = false
      })
    }
  })
}
// 表格
const columns = [
  { title: '名称', key: 'name' },
  { title: '编码', key: 'code' },
  {
    title: '图标', key: 'icon', render(row: menuInfo) {
      return h('span', { style: 'font-size:18px;' }, h(Icon, { icon: row.icon }))
    }
  },
  {
    title: '类型', key: 'isMenu', render(row: menuInfo) {
      return h('span', `${row.isMenu ? '菜单' : '按钮'}`)
    }
  },
  { title: 'URL', key: 'url' },
  {
    title: '状态', key: 'status', render(row: menuInfo) {
      return h(NTag, {
        type: row.status ? "primary" : "error",
        bordered: false,
        size: "small",
      }, {
        default: () => (row.status ? "已启用" : "已禁用")
      })
    }
  },
  {
    title: '隐藏', key: 'hidden', render(row: menuInfo) {
      return h('span', `${row.hidden ? '是' : '否'}`)
    }
  },
  {
    title: '操作', key: 'option', width: '120', render(row: menuInfo) {
      return h(
        NButton,
        {
          disabled: !authPermission.auth("/menu/edit"),
          renderIcon: () => h(Icon, { icon: "material-symbols:edit-outline" }),
          style: { color: useThemeVars().value.infoColor },
          onClick: () => {
            model.value = row
            openModal(row)
          },
        },
        {
          default: () => "编辑",
        }
      );
    }
  }
]
</script>