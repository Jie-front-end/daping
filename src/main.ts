import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App'
import router from './router'

import 'element-plus/dist/index.css'

import './main.less'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
