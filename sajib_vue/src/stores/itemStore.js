import { defineStore } from 'pinia'

export const useItemStore = defineStore('items', {
  state: () => ({
    items: JSON.parse(localStorage.getItem('items') || '[]')
  }),
  actions: {
    addItem(item) {
      item.id = Date.now()
      this.items.push(item)
      this.saveItems()
    },
    updateItem(id, updatedItem) {
      const index = this.items.findIndex(i => i.id === id)
      if (index !== -1) {
        this.items[index] = { ...this.items[index], ...updatedItem }
        this.saveItems()
      }
    },
    deleteItem(id) {
      this.items = this.items.filter(i => i.id !== id)
      this.saveItems()
    },
    saveItems() {
      localStorage.setItem('items', JSON.stringify(this.items))
    }
  }
})
