<template>
  <q-page padding>
    <div class="text-h4 q-mb-md">Restaurant Setup</div>
    <q-card>
      <q-card-section>
        <q-form @submit="onSave" class="q-gutter-md">
          <q-input v-model="info.name" label="Restaurant Name" :rules="[val => !!val || 'Required']" />
          <q-input v-model="info.address" label="Address" />
          <q-input v-model="info.phone" label="Phone Number" />
          <q-input v-model="info.branch" label="Branch Name" />
          
          <q-file v-model="logoFile" label="Logo Upload" accept="image/*" @update:model-value="handleLogo">
            <template v-slot:prepend>
              <q-icon name="attach_file" />
            </template>
          </q-file>
          <div v-if="info.logo" class="q-mt-sm">
            <img :src="info.logo" style="max-height: 100px" />
          </div>

          <div>
            <q-btn label="Save" type="submit" color="primary" />
            <q-btn label="Delete Info" color="negative" flat class="q-ml-sm" @click="onDelete" />
          </div>
        </q-form>
      </q-card-section>
    </q-card>

    <div class="row q-gutter-md q-mt-lg">
      <q-btn color="secondary" label="Go to Items" to="/items" icon="fastfood" />
      <q-btn color="secondary" label="Go to Orders" to="/orders" icon="shopping_cart" />
      <q-btn color="secondary" label="Go to Invoice" to="/invoice" icon="receipt" />
    </div>
  </q-page>
</template>

<script>
import { ref } from 'vue'
import { useRestaurantStore } from '../stores/restaurantStore'
import { useQuasar } from 'quasar'

export default {
  setup () {
    const store = useRestaurantStore()
    const $q = useQuasar()
    const info = ref({ ...store.info })
    const logoFile = ref(null)

    const handleLogo = (file) => {
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          info.value.logo = e.target.result
        }
        reader.readAsDataURL(file)
      }
    }

    const onSave = () => {
      store.updateInfo(info.value)
      $q.notify({ type: 'positive', message: 'Restaurant info saved' })
    }

    return { info, logoFile, handleLogo, onSave }
  }
}
</script>
