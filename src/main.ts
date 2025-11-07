import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { registerPlugins } from '@/plugins'
import directive from './directive'
import '@/utils/message'
const app = createApp(App)

registerPlugins(app)

directive(app)

app.mount('#app')
