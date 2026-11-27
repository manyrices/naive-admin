import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { registerPlugins } from '@/plugins'
import directive from './directive'
import '@/utils/message'

async function bootstrap() {
  // 开发环境启用 mockjs（生产构建时 import.meta.env.DEV 为 false，整段会被剔除）
  if (import.meta.env.DEV) {
    await import('@/mock')
  }
  const app = createApp(App)
  registerPlugins(app)
  directive(app)
  app.mount('#app')
}

bootstrap()
