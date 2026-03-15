<template>
  <div>
    <div class="page-header">
      <h1>{{ isEdit ? 'Modifier l\'entité' : 'Nouvelle entité' }}</h1>
      <RouterLink to="/entities" class="btn btn-secondary">← Retour</RouterLink>
    </div>

    <div class="form-card">
      <div v-if="error" class="alert alert-error">{{ error }}</div>

      <div class="form-group">
        <label>Type *</label>
        <select v-model="form.type" :disabled="isEdit">
          <option value="">-- Choisir --</option>
          <option value="person">Personne</option>
          <option value="location">Lieu</option>
        </select>
        <span v-if="errors.type" class="form-error">{{ errors.type }}</span>
      </div>

      <div class="form-group">
        <label>Nom *</label>
        <input v-model="form.name" placeholder="Ex: Jean Dupont" />
        <span v-if="errors.name" class="form-error">{{ errors.name }}</span>
      </div>

      <div class="form-group">
        <label>Description</label>
        <textarea v-model="form.description" rows="2" placeholder="Optionnel..."></textarea>
      </div>

      <!-- Person fields -->
      <template v-if="form.type === 'person'">
        <div class="form-group">
          <label>Email</label>
          <input type="email" v-model="form.email" placeholder="jean.dupont@example.com" />
          <span v-if="errors.email" class="form-error">{{ errors.email }}</span>
        </div>
        <div class="form-group">
          <label>Poste</label>
          <input v-model="form.job_title" placeholder="Ex: Développeur Backend" />
        </div>
      </template>

      <!-- Location fields -->
      <template v-if="form.type === 'location'">
        <div class="form-group">
          <label>Adresse</label>
          <input v-model="form.address" placeholder="Ex: Bâtiment A, Bureau 204" />
        </div>
      </template>

      <div class="form-actions">
        <button class="btn btn-primary" @click="submit" :disabled="loading">
          {{ loading ? 'Enregistrement...' : (isEdit ? 'Mettre à jour' : 'Créer') }}
        </button>
        <RouterLink to="/entities" class="btn btn-secondary">Annuler</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter, RouterLink } from 'vue-router';
import { useEntityStore } from '../stores/entityStore';

const route = useRoute();
const router = useRouter();
const store = useEntityStore();

const id = route.params.id;
const isEdit = computed(() => !!id);
const loading = ref(false);
const error = ref('');
const errors = ref({});

const form = ref({
  type: '',
  name: '',
  description: '',
  email: '',
  job_title: '',
  address: '',
});

onMounted(async () => {
  if (isEdit.value) {
    await store.fetchById(id);
    const e = store.currentEntity;
    if (e) {
      form.value = {
        type: e.type,
        name: e.name,
        description: e.description || '',
        email: e.email || '',
        job_title: e.job_title || '',
        address: e.address || '',
      };
    }
  }
});

const validate = () => {
  errors.value = {};
  if (!form.value.type) errors.value.type = 'Le type est requis.';
  if (!form.value.name) errors.value.name = 'Le nom est requis.';
  if (form.value.type === 'person' && form.value.email) {
    if (!/\S+@\S+\.\S+/.test(form.value.email)) errors.value.email = 'Email invalide.';
  }
  return Object.keys(errors.value).length === 0;
};

const submit = async () => {
  if (!validate()) return;
  loading.value = true;
  error.value = '';
  try {
    const payload = { ...form.value };
    if (payload.type === 'location') { delete payload.email; delete payload.job_title; }
    if (payload.type === 'person') { delete payload.address; }

    if (isEdit.value) {
      await store.update(id, payload);
    } else {
      await store.create(payload);
    }
    router.push('/entities');
  } catch (e) {
    error.value = e.response?.data?.error || e.message;
  } finally {
    loading.value = false;
  }
};
</script>
