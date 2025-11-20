<template>
  <n-space vertical>
    <n-input type="text" size="small" @input="filterIcons" v-model:value="key" placeholder="图标搜索"></n-input>
    <n-scrollbar style="height: 270px;">
      <n-grid :x-gap="12" :y-gap="8" :cols="4" style="width: 301px;height: 100%;">
        <n-grid-item v-for="item in iconComputed" style="cursor: pointer; height: 50px; width: 60px;"
          @click="selectIcon(item)">
          <Icon :icon="item" style="font-size: 25px;" />
          <n-ellipsis style="max-width: 60px">{{ item }}</n-ellipsis>
        </n-grid-item>
      </n-grid>
    </n-scrollbar>
  </n-space>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { Icon } from "@iconify/vue";


const iconList = [
  "tabler:error-404",
  "material-symbols:edit-document-outline",
  "vscode-icons:file-type-light-config",
  "material-symbols:code-blocks-outline-rounded",
  "fluent:channel-16-regular",
  "mdi:company",
  "material-symbols:date-range-outline",
  "mdi:file-document-outline",
  "ic:outline-cloud-download",
  "ic:outline-cloud-upload",
  "mdi:user",
  "ic:outline-email",
  "grommet-icons:shop",
  "material-symbols:phone-android-outline",
  "icon-park-outline:log",
  "mdi:store",
  "mdi:finance",
];

const key = ref("");
let iconComputed = ref<string[]>([...iconList])
const filterIcons = () => {
  if (key.value === '') {
    iconComputed.value = [...iconList]
  } else {
    const regex = RegExp(key.value)
    iconComputed.value = iconList.filter(item => {
      return regex.test(item)
    })
  }
}
const emit = defineEmits<{
  (event: 'selected', icon: string): void
}>()
const selectIcon = (item: string) => {
  emit('selected', item)
}
</script>
