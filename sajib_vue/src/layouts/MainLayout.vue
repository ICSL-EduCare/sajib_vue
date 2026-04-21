<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />
        <q-toolbar-title>
          Restaurant POS
        </q-toolbar-title>
        <q-btn flat round dense :icon="$q.dark.isActive ? 'light_mode' : 'dark_mode'" @click="$q.dark.toggle()" />
        <q-btn flat label="Logout" @click="logout" />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header>
          Navigation
        </q-item-label>
        <q-item clickable to="/restaurant" exact>
          <q-item-section avatar><q-icon name="store" /></q-item-section>
          <q-item-section>Restaurant Setup</q-item-section>
        </q-item>
        <q-item clickable to="/items" exact>
          <q-item-section avatar><q-icon name="fastfood" /></q-item-section>
          <q-item-section>All Items</q-item-section>
        </q-item>
        <q-item clickable to="/orders" exact>
          <q-item-section avatar><q-icon name="shopping_cart" /></q-item-section>
          <q-item-section>Orders</q-item-section>
        </q-item>
        <q-item clickable to="/invoice" exact>
          <q-item-section avatar><q-icon name="receipt" /></q-item-section>
          <q-item-section>Invoices</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'

export default {
  name: 'MainLayout',
  setup () {
    const leftDrawerOpen = ref(false)
    const router = useRouter()
    const userStore = useUserStore()

    return {
      leftDrawerOpen,
      toggleLeftDrawer () {
        leftDrawerOpen.value = !leftDrawerOpen.value
      },
      logout () {
        userStore.logout()
        router.push('/')
      }
    }
  }
}
</script>
