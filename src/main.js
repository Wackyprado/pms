import { createApp } from 'vue'
import App from './App.vue'
import PrimeVue from 'primevue/config'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Aura from '@primeuix/themes/aura'

// PrimeVue 4 theme + core
// import 'primevue/resources/themes/saga-blue/theme.css'
// import 'primevue/resources/primevue.min.css'
import 'primeicons/primeicons.css'
import './index.css'

const app = createApp(App)
app.use(PrimeVue, { ripple: true, theme: { preset: Aura } })
app.component('PButton', Button)
app.component('PDialog', Dialog)
app.component('PInputText', InputText)
app.component('PTextarea', Textarea)

app.mount('#app')
