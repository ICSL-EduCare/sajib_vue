<template>
  <q-page padding>
    <div class="row q-col-gutter-md">
      <!-- Item Selection -->
      <div class="col-xs-12 col-md-8">
        <div class="text-h5 q-mb-md">Select Items</div>
        <q-input v-model="search" label="Search" dense outlined class="q-mb-md" />
        <div class="row q-col-gutter-sm">
          <div v-for="item in filteredItems" :key="item.id" class="col-xs-6 col-sm-4 col-md-3">
            <q-card class="cursor-pointer" @click="addToCart(item)" v-ripple>
              <q-card-section>
                <div class="text-subtitle1">{{ item.name }}</div>
                <div class="text-caption">{{ item.category }}</div>
                <div class="text-bold text-primary">${{ item.price }}</div>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </div>

      <!-- Cart / Order Form -->
      <div class="col-xs-12 col-md-4">
        <q-card>
          <q-card-section class="bg-primary text-white">
            <div class="text-h6">Current Order</div>
          </q-card-section>
          <q-card-section>
            <q-list separator>
              <q-item v-for="(item, index) in orderStore.cart" :key="index">
                <q-item-section>
                  <q-item-label>{{ item.name }}</q-item-label>
                  <q-item-label caption>${{ item.price }} x {{ item.quantity }}</q-item-label>
                </q-item-section>
                <q-item-section side>
                  <div class="row items-center">
                    <q-btn flat round dense icon="remove" size="sm" @click="orderStore.updateQuantity(index, item.quantity - 1)" />
                    <span class="q-mx-sm">{{ item.quantity }}</span>
                    <q-btn flat round dense icon="add" size="sm" @click="orderStore.updateQuantity(index, item.quantity + 1)" />
                  </div>
                </q-item-section>
              </q-item>
            </q-list>
            <div v-if="orderStore.cart.length === 0" class="text-center q-pa-md text-grey">
              No items selected
            </div>
            <div class="text-h6 text-right q-mt-md">Total: ${{ orderStore.cartTotal }}</div>
          </q-card-section>

          <q-separator />

          <q-card-section>
            <q-form @submit="onSubmitOrder" class="q-gutter-sm">
              <q-input v-model="customer.name" label="Customer Name" :rules="[val => !!val || 'Required']" dense />
              <q-input v-model="customer.phone" label="Phone Number" :rules="[val => !!val || 'Required']" dense />
              <div class="row q-col-gutter-sm">
                <div class="col">
                  <q-input v-model="customer.table" label="Table No" dense />
                </div>
                <div class="col">
                  <q-input v-model="customer.seat" label="Seat No" dense />
                </div>
              </div>
              <q-btn label="Submit Order" type="submit" color="positive" class="full-width q-mt-md" :disable="orderStore.cart.length === 0" />
            </q-form>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
import { ref, reactive, computed } from 'vue'
import { useItemStore } from '../stores/itemStore'
import { useOrderStore } from '../stores/orderStore'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

export default {
  setup () {
    const itemStore = useItemStore()
    const orderStore = useOrderStore()
    const router = useRouter()
    const $q = useQuasar()
    const search = ref('')
    
    const customer = reactive({
      name: '',
      phone: '',
      table: '',
      seat: ''
    })

    const filteredItems = computed(() => {
      if (!search.value) return itemStore.items
      const s = search.value.toLowerCase()
      return itemStore.items.filter(i => i.name.toLowerCase().includes(s))
    })

    const addToCart = (item) => {
      orderStore.addToCart(item)
    }

    const onSubmitOrder = () => {
      orderStore.submitOrder({ ...customer })
      $q.notify({ type: 'positive', message: 'Order placed successfully' })
      router.push('/invoice')
    }

    return { itemStore, orderStore, search, filteredItems, addToCart, customer, onSubmitOrder }
  }
}
</script>
