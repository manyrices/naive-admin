<template>
    <n-layout has-sider style="height: 100vh;">
        <n-layout-sider bordered show-trigger collapse-mode="width" :collapsed-width="64" :width="240"
            :collapsed="collapsed" @collapse="collapsed = true" @expand="collapsed = false" :native-scrollbar="false"
            :inverted="true">
            <div class="user-center" :style="`--move-distance:${collapsed ? 9 : 24}px`">
                <div>
                    <n-avatar round size="large" src="https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg" />
                </div>
                <n-dropdown trigger="click" :options="[
                    {
                        label: '修改密码',
                        key: 'changepwd',
                        icon: () => h(Icon, { icon: 'mdi:password-reset' })
                    }, {
                        type: 'divider',
                        key: 'd1'
                    },
                    {
                        label: '退出登录',
                        key: 'logout',
                        icon: () => h(Icon, { icon: 'mdi:sign-out' })
                    }
                ]" @select="handleSelect">
                    <n-button type="success" text v-show="collapsed ? false : true">{{ useApp.name }}</n-button>
                </n-dropdown>
            </div>
            <n-divider />
            <n-menu :collapsed="collapsed" v-model:value="currPage" :inverted="true" :collapsed-width="64"
                :collapsed-icon-size="22" :options="useApp.menuOptions" key-field="url" children-field="menuTree" />
        </n-layout-sider>
        <n-layout>
            <n-layout-header>
                <n-tabs type="card" v-model:value="currPage" closable tab-style="min-width: 80px;"
                    @update:value="(name: any) => useApp.changePage(name)"
                    @close="(name: any) => useApp.delCachePage(name)">
                    <n-tab-pane style="padding: 0;" v-for="item in Array.from(useApp.cachePages).reverse()" :name="item"
                        :tab="useApp.pathToChn.get(item)"></n-tab-pane>
                </n-tabs>
            </n-layout-header>
            <n-layout-content style="padding: 10px;">
                <router-view v-slot="{ Component }">
                    <Transition name='slide-right' mode="out-in">
                        <keep-alive :exclude="whiteList" :include="Array.from(useApp.cachePages)">
                            <component :is="Component" />
                        </keep-alive>
                    </Transition>
                </router-view>
            </n-layout-content>
            <!-- <n-layout-footer style="background-color: #FAFAFC;text-align: right;padding: 5px;" position="absolute">
                <span style="color: rgb(205 205 205);">Copyright ©广州辰航信息科技有限公司, All Rights Reserved.</span>
            </n-layout-footer> -->
        </n-layout>
    </n-layout>
    <resetPwd :visible="visible" @closeModal="visible = false" />
</template>

<script setup lang="ts">
import resetPwd from '@/components/resetPwd.vue';
import { whiteList } from '@/router';
import { useAppStore } from '@/stores/app';
import { storeToRefs } from 'pinia';
import { h, ref } from 'vue';
import { Icon } from '@iconify/vue';

const useApp = useAppStore()
const { currPage, collapsed } = storeToRefs(useApp)

// 头像功能
const visible = ref(false)
const handleSelect = (key: string | number) => {
    switch (key) {
        case 'logout':
            window.$dialog.warning({
                title: '警告',
                content: '你确定注销当前账号？',
                positiveText: '确定',
                negativeText: '取消',
                draggable: true,
                onPositiveClick: () => {
                    useApp.logout()
                },
                onNegativeClick: () => {
                    console.log('close')
                }
            })
            break;
        case 'changepwd':
            visible.value = true
            break;

    }
}

</script>
<style>
.n-tabs-pad {
    background-color: #f7f7f7;
}
</style>
<style lang="scss" scoped>
.user-center {
    display: flex;
    align-items: center;
    gap: 20px;
    overflow: hidden;
    margin-top: 24px;
    transform: translateX(var(--move-distance));
    transition: all .2s linear;

    &>span {
        flex-shrink: 0;
    }
}

</style>