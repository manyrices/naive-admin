import { createDiscreteApi } from 'naive-ui';
const { message, dialog } = createDiscreteApi(['message', 'dialog']);
window.$message = message; // 挂载到全局对象
window.$dialog = dialog; // 挂载到全局对象