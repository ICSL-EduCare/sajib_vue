<template>
  <q-page padding>
    <div class="row justify-between items-center q-mb-md">
      <div class="text-h4">All Items</div>
      <q-btn color="primary" label="Add New Item" @click="showAdd = true" />
    </div>

    <q-input v-model="search" label="Search Items" dense outlined class="q-mb-md">
      <template v-slot:append><q-icon name="search" /></template>
    </q-input>

    <div class="row q-col-gutter-md">
      <div v-for="item in filteredItems" :key="item.id" class="col-xs-12 col-sm-6 col-md-4">
        <q-card>
          <q-card-section>
            <div class="text-h6">{{ item.name }}</div>
            <div class="text-subtitle2">{{ item.category }}</div>
            <div class="text-h5 text-primary">${{ item.price }}</div>
          </q-card-section>
          <q-card-actions align="right">
            <q-btn flat icon="edit" color="primary" @click="editItem(item)" />
            <q-btn flat icon="delete" color="negative" @click="deleteItem(item.id)" />
          </q-card-actions>
        </q-card>
      </div>
    </div>

    <q-dialog v-model="showAdd">
      <q-card style="min-width: 350px">
        <q-card-section>
          <div class="text-h6">{{ isEditing ? 'Edit Item' : 'Add Item' }}</div>
        </q-card-section>
        <q-card-section>
          <q-form @submit="onSubmit" class="q-gutter-md">
            <q-input v-model="formData.name" label="Item Name" :rules="[val => !!val || 'Required']" />
            <q-input v-model="formData.category" label="Category" :rules="[val => !!val || 'Required']" />
            <q-input v-model.number="formData.price" label="Price" type="number" :rules="[val => !!val || 'Required']" />
            <div align="right">
              <q-btn flat label="Cancel" v-close-popup />
              <q-btn label="Save" type="submit" color="primary" />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script>
import { ref, reactive, computed } from 'vue'
import { useItemStore } from '../stores/itemStore'
import { useQuasar } from 'quasar'

export default {
  setup () {
    const store = useItemStore()
    const $q = useQuasar()
    const showAdd = ref(false)
    const isEditing = ref(false)
    const search = ref('')
    const editingId = ref(null)

    const formData = reactive({ name: '', category: '', price: 0 })

    const filteredItems = computed(() => {
      if (!search.value) return store.items
      const s = search.value.toLowerCase()
      return store.items.filter(i => i.name.toLowerCase().includes(s) || i.category.toLowerCase().includes(s))
    })

    const onSubmit = () => {
      if (isEditing.value) {
        store.updateItem(editingId.value, formData)
        $q.notify({ type: 'positive', message: 'Item updated' })
      } else {
        store.addItem({ ...formData })
        $q.notify({ type: 'positive', message: 'Item added' })
      }
      showAdd.value = false
      resetForm()
    }

    const editItem = (item) => {
      isEditing.value = true
      editingId.value = item.id
      Object.assign(formData, item)
      showAdd.value = true
    }

    const deleteItem = (id) => {
      $q.dialog({
        title: 'Confirm',
        message: 'Delete this item?',
        cancel: true,
        persistent: true
      }).onOk(() => {
        store.deleteItem(id)
        $q.notify({ type: 'info', message: 'Item deleted' })
      })
    }

    const resetForm = () => {
      isEditing.value = false
      editingId.value = null
      formData.name = ''
      formData.category = ''
      formData.price = 0
    }

    return { store, showAdd, formData, onSubmit, filteredItems, search, editItem, deleteItem, isEditing }
  }
}
</script>
