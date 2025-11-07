import type { App } from 'vue';
import { authDirective } from './auth';

/**
 * 导出指令方法：v-xxx
 * @methods authDirective 用户权限指令，用法：v-auth
 */
const directive = (app: App)=> {
	// 用户权限指令
	authDirective(app)
}

export default directive