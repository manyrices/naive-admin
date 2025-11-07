<template>
    <n-modal v-model:show="props.visible" :mask-closable=false>
        <n-card title="修改密码" style="width: 400px;">
            <n-form ref="resetPwdRef" :model="resetPwdQuery" :rules="rules">
                <n-form-item path="oldPwd" label="旧密码">
                    <n-input placeholder="请输入旧密码" v-model:value="resetPwdQuery.oldPwd" @keydown.enter.prevent />
                </n-form-item>
                <n-form-item path="newPwd" label="新密码">
                    <n-input placeholder="请输入新密码" v-model:value="resetPwdQuery.newPwd" type="password" @input="handlePasswordInput"
                        @keydown.enter.prevent />
                </n-form-item>
                <n-form-item ref="rPasswordFormItemRef" first path="newPwd2" label="重复密码">
                    <n-input placeholder="请重复新密码" v-model:value="resetPwdQuery.newPwd2" :disabled="!resetPwdQuery.newPwd" type="password"
                        @keydown.enter.prevent />
                </n-form-item>
                <n-space>
                    <n-button @click="emit('closeModal')">取 消</n-button>
                    <n-button :loading="loading" type="primary" block @click="submit">
                        提交
                    </n-button>
                </n-space>
            </n-form>
        </n-card>
    </n-modal>
</template>

<script setup lang="ts">
import { userChangePwd } from '@/api/usr/usr'
import type { FormItemRule, FormRules } from 'naive-ui'
import { reactive, ref, useTemplateRef } from 'vue'

const props = defineProps(['visible'])
const emit = defineEmits(['closeModal'])
// 重置密码
const resetPwdQuery = reactive({
    oldPwd: '',
    newPwd: '',
    newPwd2: ''
})
const loading = ref(false)
const formRef = useTemplateRef('resetPwdRef')
const rPasswordFormItemRef = useTemplateRef('rPasswordFormItemRef')
function validatePasswordStartWith(rule: FormItemRule, value: string): boolean {
  return (
    !!resetPwdQuery.newPwd
    && resetPwdQuery.newPwd.startsWith(value)
    && resetPwdQuery.newPwd.length >= value.length
  )
}

function validatePasswordSame(rule: FormItemRule, value: string): boolean {
  return value === resetPwdQuery.newPwd
}
function handlePasswordInput() {
  if (resetPwdQuery.newPwd2) {
    rPasswordFormItemRef.value?.validate({ trigger: 'password-input' })
  }
}
const rules: FormRules = {
    oldPwd: [
    {
      required: true,
      message: '请输入旧密码'
    }
  ],
  newPwd: [
    {
      required: true,
      message: '请输入新密码'
    }
  ],
  newPwd2: [
    {
      required: true,
      message: '请再次输入新密码',
      trigger: ['input', 'blur']
    },
    {
      validator: validatePasswordStartWith,
      message: '两次密码输入不一致',
      trigger: 'input'
    },
    {
      validator: validatePasswordSame,
      message: '两次密码输入不一致',
      trigger: ['blur', 'password-input']
    }
  ]
}

function submit(e: MouseEvent) {
    e.preventDefault()
    formRef.value?.validate((errors: any) => {
        if (!errors) {
            loading.value = true
            userChangePwd(resetPwdQuery).then(res => {
                window.$message.success('修改成功')
                emit('closeModal')
            }).finally(() => {
                loading.value = false
            })
        }
    })
}
</script>