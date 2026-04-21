import { defineStore } from 'pinia'

export const useOrderStore = defineStore('orders', {
  state: () => ({
    orders: JSON.parse(localStorage.getItem('orders') || '[]'),
    cart: []
  }),
  getters: {
    cartTotal: (state) => state.cart.reduce((sum, item) => sum + (Number(item.price) * (item.quantity || 1)), 0)
  },
  actions: {
    addToCart(item) {
      const existing = this.cart.find(i => i.id === item.id)
      if (existing) {
        existing.quantity = (existing.quantity || 1) + 1
      } else {
        this.cart.push({ ...item, quantity: 1 })
      }
    },
    removeFromCart(index) {
      this.cart.splice(index, 1)
    },
    updateQuantity(index, quantity) {
      if (quantity <= 0) {
        this.removeFromCart(index)
      } else {
        this.cart[index].quantity = quantity
      }
    },
    clearCart() {
      this.cart = []
    },
    submitOrder(customerDetails) {
      const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        customer: customerDetails,
        items: [...this.cart],
        total: this.cartTotal,
        status: 'Upcoming'
      }
      this.orders.unshift(order)
      this.saveOrders()
      this.clearCart()
      return order.id
    },
    updateStatus(id, status) {
      const order = this.orders.find(o => o.id === id)
      if (order) {
        order.status = status
        this.saveOrders()
      }
    },
    saveOrders() {
      localStorage.setItem('orders', JSON.stringify(this.orders))
    }
  }
})
