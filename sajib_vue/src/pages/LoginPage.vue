<template>
  <div class="flex flex-center window-height bg-grey-2">
    <q-card style="width: 400px; max-width: 90vw;">
      <q-card-section class="bg-primary text-white">
        <div class="text-h6">Login</div>
      </q-card-section>
      <q-card-section>
        <q-form @submit="onSubmit" class="q-gutter-md">
          <q-input v-model="email" label="Email" type="email" lazy-rules :rules="[val => !!val || 'Required']" />
          <q-input v-model="password" label="Password" type="password" lazy-rules :rules="[val => !!val || 'Required']" />
          <div>
            <q-btn label="Login" type="submit" color="primary" />
            <q-btn flat label="Register" color="primary" @click="showRegister = true" />
          </div>
        </q-form>
      </q-card-section>
    </q-card>

    <q-dialog v-model="showRegister">
      <q-card style="width: 400px; max-width: 90vw;">
        <q-card-section class="bg-primary text-white">
          <div class="text-h6">Register</div>
        </q-card-section>
        <q-card-section>
          <q-form @submit="onRegister" class="q-gutter-md">
            <q-input v-model="regData.name" label="Name" lazy-rules :rules="[val => !!val || 'Required']" />
            <q-input v-model="regData.email" label="Email" type="email" lazy-rules :rules="[val => !!val || 'Required']" />
            <q-input v-model="regData.phone" label="Phone" lazy-rules :rules="[val => !!val || 'Required']" />
            <q-input v-model="regData.password" label="Password" type="password" lazy-rules :rules="[val => !!val || 'Required']" />
            <q-input v-model="regData.confirmPassword" label="Confirm Password" type="password" lazy-rules 
              :rules="[val => !!val || 'Required', val => val === regData.password || 'Passwords do not match']" />
            <div>
              <q-btn label="Register" type="submit" color="primary" />
              <q-btn flat label="Close" v-close-popup color="primary" />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'
import { useQuasar } from 'quasar'

export default {
  setup () {
    const $q = useQuasar()
    const router = useRouter()
    const userStore = useUserStore()
    
    const email = ref('')
    const password = ref('')
    const showRegister = ref(false)
    
    const regData = reactive({
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: ''
    })

    const onSubmit = () => {
      if (userStore.login(email.value, password.value)) {
        $q.notify({ type: 'positive', message: 'Logged in successfully' })
        router.push('/restaurant')
      } else {
        $q.notify({ type: 'negative', message: 'Invalid credentials' })
      }
    }

    const onRegister = () => {
      try {
        userStore.register({ ...regData })
        $q.notify({ type: 'positive', message: 'Registered successfully. Please login.' })
        showRegister.value = false
        // Reset form
        Object.keys(regData).forEach(k => regData[k] = '')
      } catch (e) {
        $q.notify({ type: 'negative', message: e.message })
      }
    }

    return { email, password, showRegister, regData, onSubmit, onRegister }
  }
}
</script>
