import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import './styles/main.css' // 👈 引入 Tailwind v4 CSS
import App from './App.vue'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')