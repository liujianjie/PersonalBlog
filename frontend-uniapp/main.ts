import { createSSRApp } from 'vue'
import { createPinia } from 'pinia'
import 'virtual:uno.css'
import './styles/theme.css'
import './styles/hljs.css'
import 'katex/dist/katex.min.css'
import App from './App.vue'
import { prepareSeoPostRoute } from './composables/seo-routing'

prepareSeoPostRoute()

export function createApp() {
  const app = createSSRApp(App)
  app.use(createPinia())
  return { app }
}

