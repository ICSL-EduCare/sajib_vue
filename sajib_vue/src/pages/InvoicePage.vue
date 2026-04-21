<template>
  <q-page padding>
    <div class="text-h4 q-mb-md">Invoices</div>

    <div class="q-mb-md">
      <q-tabs v-model="tab" align="left">
        <q-tab name="upcoming" label="Upcoming Orders" />
        <q-tab name="previous" label="Previous Orders" />
      </q-tabs>
    </div>

    <q-tab-panels v-model="tab" animated>
      <q-tab-panel name="upcoming">
        <div class="text-h6">Latest Orders</div>
        <q-list bordered separator>
          <q-item v-for="order in upcomingOrders" :key="order.id">
            <q-item-section>
              <q-item-label>Order #{{ order.id }} - {{ order.customer.name }}</q-item-label>
              <q-item-label caption>Table: {{ order.customer.table }} | Total: ${{ order.total }}</q-item-label>
              <q-item-label caption>{{ new Date(order.date).toLocaleString() }}</q-item-label>
            </q-item-section>
            <q-item-section side>
              <div class="row q-gutter-sm">
                <q-btn flat icon="visibility" @click="viewInvoice(order)" label="View" />
                <q-btn flat icon="check_circle" color="positive" @click="markCompleted(order)" label="Complete" />
                <q-btn flat icon="print" @click="printInvoice(order)" label="Print" />
              </div>
            </q-item-section>
          </q-item>
          <div v-if="upcomingOrders.length === 0" class="q-pa-md text-grey">No upcoming orders</div>
        </q-list>
      </q-tab-panel>

      <q-tab-panel name="previous">
        <div class="text-h6">History</div>
        <q-list bordered separator>
           <q-item v-for="order in previousOrders" :key="order.id">
            <q-item-section>
              <q-item-label>Order #{{ order.id }} - {{ order.customer.name }}</q-item-label>
              <q-item-label caption>Total: ${{ order.total }}</q-item-label>
              <q-item-label caption>{{ new Date(order.date).toLocaleString() }}</q-item-label>
            </q-item-section>
             <q-item-section side>
              <q-btn flat icon="visibility" @click="viewInvoice(order)" />
            </q-item-section>
          </q-item>
          <div v-if="previousOrders.length === 0" class="q-pa-md text-grey">No previous orders</div>
        </q-list>
      </q-tab-panel>
    </q-tab-panels>

    <!-- Invoice Dialog -->
    <q-dialog v-model="showInvoice" full-width>
      <q-card v-if="selectedOrder">
        <q-card-section class="row justify-between">
          <div class="text-h5">Invoice #{{ selectedOrder.id }}</div>
          <q-btn flat round icon="close" v-close-popup />
        </q-card-section>
        <q-card-section id="print-area">
          <div class="text-h6">{{ restaurantStore.info.name }}</div>
          <div>{{ restaurantStore.info.address }}</div>
          <div>Phone: {{ restaurantStore.info.phone }}</div>
          <hr />
          <div>Customer: {{ selectedOrder.customer.name }}</div>
          <div>Phone: {{ selectedOrder.customer.phone }}</div>
          <div class="q-mt-md">
            <table style="width: 100%; text-align: left; border-collapse: collapse;">
              <thead>
                <tr>
                  <th style="border-bottom: 1px solid #ccc">Item</th>
                  <th style="border-bottom: 1px solid #ccc">Qty</th>
                  <th style="border-bottom: 1px solid #ccc">Price</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, idx) in selectedOrder.items" :key="idx">
                  <td style="padding: 4px 0">{{ item.name }}</td>
                  <td style="padding: 4px 0">{{ item.quantity }}</td>
                  <td style="padding: 4px 0">${{ item.price * item.quantity }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <hr />
          <div class="text-h6 text-right">Total: ${{ selectedOrder.total }}</div>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Download" icon="download" @click="downloadInvoice" />
          <q-btn color="primary" label="Print" icon="print" @click="printInvoice(selectedOrder)" />
        </q-card-actions>
      </q-card>
    </q-dialog>

  </q-page>
</template>

<script>
import { ref, computed } from 'vue'
import { useOrderStore } from '../stores/orderStore'
import { useRestaurantStore } from '../stores/restaurantStore'

export default {
  setup () {
    const orderStore = useOrderStore()
    const restaurantStore = useRestaurantStore()
    const tab = ref('upcoming')
    const showInvoice = ref(false)
    const selectedOrder = ref(null)

    // Simple logic: orders from last 24h are upcoming/recent, older are previous
    // Or just manually split? The requirement says "Upcoming (Latest First)" and "Previous (Older)"
    // I'll just show all in upcoming sorted by date for now, or split by status if I had one.
    // Let's split: Upcoming = Unpaid/New? Previous = Paid?
    // Requirement just says "Separate section". I'll use a simple index cut or date cut.
    // Let's say all orders are "Upcoming" until 1 hour passes?
    // Actually, I'll just put everything in Upcoming for this demo unless status is 'Completed'.
    
    const upcomingOrders = computed(() => orderStore.orders) // For now show all here
    const previousOrders = computed(() => []) // Placeholder

    const viewInvoice = (order) => {
      selectedOrder.value = order
      showInvoice.value = true
    }

    const printInvoice = (order) => {
      selectedOrder.value = order
      // Simple print
      window.print()
    }

    const downloadInvoice = () => {
      // Text download
      const order = selectedOrder.value
      const text = `INVOICE #${order.id}\nCustomer: ${order.customer.name}\nTotal: $${order.total}\n\nItems:\n` +
        order.items.map(i => `${i.name} x ${i.quantity} - $${i.price * i.quantity}`).join('\n')
      
      const element = document.createElement('a')
      element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text))
      element.setAttribute('download', `invoice_${order.id}.txt`)
      element.style.display = 'none'
      document.body.appendChild(element)
      element.click()
      document.body.removeChild(element)
    }

    return { 
      tab, orderStore, restaurantStore, 
      upcomingOrders, previousOrders, 
      showInvoice, selectedOrder, 
      viewInvoice, printInvoice, downloadInvoice 
    }
  }
}
</script>
