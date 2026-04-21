import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    users: JSON.parse(localStorage.getItem('users') || '[]'),
    currentUser: JSON.parse(localStorage.getItem('currentUser') || 'null')
  }),
  actions: {
    register(user) {
      if (this.users.find(u => u.email === user.email)) {
        throw new Error('Email already registered')
      }
      this.users.push(user)
      this.saveUsers()
    },
    login(email, password) {
      const user = this.users.find(u => u.email === email && u.password === password)
      if (user) {
        this.currentUser = user
        localStorage.setItem('currentUser', JSON.stringify(user))
        return true
      }
      return false
    },
    logout() {
      this.currentUser = null
      localStorage.removeItem('currentUser')
    },
    saveUsers() {
      localStorage.setItem('users', JSON.stringify(this.users))
    }
  }
})
