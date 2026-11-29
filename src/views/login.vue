<template>
    <div>
        <n-modal v-model:show="showModal" :mask-closable="false">
            <n-card title="Naive Admin" embedded style="max-width: 500px;">
                <n-form ref="formRef" :model="formValue" :rules="rules" label-width="auto">
                    <n-form-item label="账号" path="loginID">
                        <n-input placeholder="账号" v-model:value="formValue.loginID">
                            <template #prefix>
                                <n-icon>
                                    <Icon icon="mdi:account" />
                                </n-icon>
                            </template>
                        </n-input>
                    </n-form-item>
                    <n-form-item label="密码" path="password">
                        <n-input type="password" show-password-on="mousedown" placeholder="密码"
                            v-model:value="formValue.password">
                            <template #prefix>
                                <n-icon>
                                    <Icon icon="mdi:lock-outline" />
                                </n-icon>
                            </template>
                        </n-input>
                    </n-form-item>
                    <div class="tips">登录遇到问题？请联系管理员处理。</div>
                    <n-button :loading="loading" type="primary" attr-type="submit" block @click="submit">
                        登 录
                    </n-button>
                </n-form>
            </n-card>
        </n-modal>
    </div>
</template>

<script setup lang="ts">
import { Icon } from "@iconify/vue";
import type { loginType } from '@/api/usr/usr';
import { useAppStore } from '@/stores/app';
import { reactive, ref, useTemplateRef } from 'vue';
const formValue: loginType = reactive({
    loginID: 'admin',
    password: '123456'
})

const rules = {
    loginID: {
        required: true,
        message: '请输入账号',
        trigger: 'blur'
    },
    password: {
        required: true,
        message: '请输入密码',
        trigger: 'blur'
    }
}
const showModal = ref(true)
const loading = ref(false)
const formRef = useTemplateRef('formRef')
const useApp = useAppStore()
function submit(e: MouseEvent) {
    e.preventDefault()
    formRef.value?.validate((errors: any) => {
        if (!errors) {
            loading.value = true
            useApp.renderLogin(formValue).finally(() => loading.value = false)
        }
    })
}
</script>

<style lang="scss" scoped>
.tips {
    color: #00000099;
    line-height: 1.425;
    background-color: rgb(232, 232, 232);
    padding: 1rem;
    border-radius: 5px;
    margin-bottom: 15px;
}
</style>