import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { registerPlugins } from '@/plugins'
import directive from './directive'
import '@/utils/message'

async function bootstrap() {
  // 开发环境默认启用 mockjs；GitHub Pages 静态演示通过 VITE_ENABLE_MOCK 显式开启。
  // 普通生产构建两者均为 false，整段会被剔除，不会打进产物。
  if (import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCK === 'true') {
    await import('@/mock')
  }
  const app = createApp(App)
  registerPlugins(app)
  directive(app)
  app.mount('#app')
}

bootstrap()
