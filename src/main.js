import { createApp } from 'vue'
import App from './App.vue'
import lazyPlugin from 'vue3-lazy'

import router from './router'
import { createPinia } from 'pinia'
import { useLibraryStore } from '@/store/library'
import loadingDirective from '@/components/base/loading/directive'
import noResultDirective from '@/components/base/no-result/directive'
import defaultImage from '@/assets/images/default.png'
import '@/assets/scss/index.scss'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
useLibraryStore(pinia).refreshSongs()

app
  .use(router)
  .use(lazyPlugin, {
    loading: defaultImage,
  })
  .directive('loading', loadingDirective)
  .directive('no-result', noResultDirective)
  .mount('#app')
