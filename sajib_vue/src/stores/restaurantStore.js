import { defineStore } from 'pinia'

export const useRestaurantStore = defineStore('restaurant', {
  state: () => ({
    info: JSON.parse(localStorage.getItem('restaurantInfo') || '{}')
  }),
  actions: {
    updateInfo(data) {
      this.info = { ...this.info, ...data }
      localStorage.setItem('restaurantInfo', JSON.stringify(this.info))
    }
  }
})
