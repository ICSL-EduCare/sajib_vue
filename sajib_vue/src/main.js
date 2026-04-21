import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { 
  Quasar, 
  Notify, 
  Dialog,
  // Components
  QLayout, QHeader, QDrawer, QPageContainer, QPage, QToolbar, QToolbarTitle, 
  QBtn, QIcon, QList, QItem, QItemSection, QItemLabel, 
  QCard, QCardSection, QCardActions, 
  QForm, QInput, QFile, QSeparator, 
  QTabs, QTab, QTabPanels, QTabPanel, 
  QDialog, QImg, QAvatar
} from 'quasar'
import '@quasar/extras/material-icons/material-icons.css'
import 'quasar/dist/quasar.css'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Quasar, {
  components: {
    QLayout, QHeader, QDrawer, QPageContainer, QPage, QToolbar, QToolbarTitle, 
    QBtn, QIcon, QList, QItem, QItemSection, QItemLabel, 
    QCard, QCardSection, QCardActions, 
    QForm, QInput, QFile, QSeparator, 
    QTabs, QTab, QTabPanels, QTabPanel, 
    QDialog, QImg, QAvatar
  },
  plugins: {
    Notify,
    Dialog
  },
  config: {
    brand: {
      primary: '#1976D2',
      secondary: '#26A69A',
      accent: '#9C27B0',

      dark: '#1d1d1d',

      positive: '#21BA45',
      negative: '#C10015',
      info: '#31CCEC',
      warning: '#F2C037'
    }
  }
})

app.mount('#app')
