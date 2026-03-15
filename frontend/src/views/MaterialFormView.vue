<template>
  <div>
    <div class="page-header">
      <h1>{{ isEdit ? 'Modifier le matériel' : 'Nouveau matériel' }}</h1>
      <RouterLink to="/materials" class="btn btn-secondary">← Retour</RouterLink>
    </div>

    <div class="form-card">
      <div v-if="error" class="alert alert-error">{{ error }}</div>

      <div class="form-group">
        <label>Nom *</label>
        <input v-model="form.name" placeholder="Ex: MacBook Pro 14" />
        <span v-if="errors.name" class="form-error">{{ errors.name }}</span>
      </div>

      <div class="form-group">
        <label>Catégorie *</label>
        <select v-model="form.category">
          <option value="">-- Choisir --</option>
          <option v-for="cat in categories" :key="cat">{{ cat }}</option>
        </select>
        <span v-if="errors.category" class="form-error">{{ errors.category }}</span>
      </div>

      <div class="form-group">
        <label>Numéro de série *</label>
        <input v-model="form.serial_number" placeholder="Ex: SN-12345-ABC" />
        <span v-if="errors.serial_number" class="form-error">{{ errors.serial_number }}</span>
      </div>

      <div class="form-group">
        <label>Date d'achat *</label>
        <input type="date" v-model="form.purchase_date" />
        <span v-if="errors.purchase_date" class="form-error">{{ errors.purchase_date }}</span>
      </div>

      <div class="form-group">
        <label>Statut</label>
        <select v-model="form.status">
          <option value="Available">Disponible</option>
          <option value="Assigned">Assigné</option>
          <option value="Under maintenance">En maintenance</option>
        </select>
      </div>

      <div class="form-group">
        <label>Notes</label>
        <textarea v-model="form.notes" rows="3" placeholder="Remarques optionnelles..."></textarea>
      </div>

      <div class="form-actions">
        <button class="btn btn-primary" @click="submit" :disabled="loading">
          {{ loading ? 'Enregistrement...' : (isEdit ? 'Mettre à jour' : 'Créer') }}
        </button>
        <RouterLink to="/materials" class="btn btn-secondary">Annuler</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter, RouterLink } from 'vue-router';
import { useMaterialStore } from '../stores/materialStore';

const route = useRoute();
const router = useRouter();
const store = useMaterialStore();

const id = route.params.id;
const isEdit = computed(() => !!id);
const loading = ref(false);
const error = ref('');
const errors = ref({});
const categories = ['Laptop', 'Screen', 'Phone', 'Furniture', 'Other'];

const form = ref({
  name: '',
  category: '',
  serial_number: '',
  purchase_date: '',
  status: 'Available',
  notes: '',
});

onMounted(async () => {
  if (isEdit.value) {
    await store.fetchById(id);
    const m = store.currentMaterial;
    if (m) {
      form.value = {
        name: m.name,
        category: m.category,
        serial_number: m.serial_number,
        purchase_date: m.purchase_date,
        status: m.status,
        notes: m.notes || '',
      };
    }
  }
});

const validate = () => {
  errors.value = {};
  if (!form.value.name) errors.value.name = 'Le nom est requis.';
  if (!form.value.category) errors.value.category = 'La catégorie est requise.';
  if (!form.value.serial_number) errors.value.serial_number = 'Le numéro de série est requis.';
  if (!form.value.purchase_date) errors.value.purchase_date = "La date d'achat est requise.";
  return Object.keys(errors.value).length === 0;
};

const submit = async () => {
  if (!validate()) return;
  loading.value = true;
  error.value = '';
  try {
    if (isEdit.value) {
      await store.update(id, form.value);
    } else {
      await store.create(form.value);
    }
    router.push('/materials');
  } catch (e) {
    error.value = e.response?.data?.error || e.message;
  } finally {
    loading.value = false;
  }
};
</script>
