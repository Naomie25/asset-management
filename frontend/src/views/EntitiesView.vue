<template>
  <div>
    <div class="page-header">
      <h1>Entités</h1>
      <RouterLink to="/entities/new" class="btn btn-primary">+ Nouvelle entité</RouterLink>
    </div>

    <div class="filters">
      <input v-model="search" placeholder="Rechercher..." />
      <select v-model="filterType">
        <option value="">Tous les types</option>
        <option value="person">Personne</option>
        <option value="location">Lieu</option>
      </select>
    </div>

    <div class="table-container">
      <div v-if="store.loading" class="loading">Chargement...</div>
      <div v-else-if="filtered.length === 0" class="empty-state">
        <p>Aucune entité trouvée.</p>
        <RouterLink to="/entities/new" class="btn btn-primary">Créer une entité</RouterLink>
      </div>
      <table v-else>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Type</th>
            <th>Email / Adresse</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="e in filtered" :key="e.id">
            <td>{{ e.name }}</td>
            <td>
              <span :class="e.type === 'person' ? 'badge-blue' : 'badge-yellow'" class="badge">
                {{ e.type === 'person' ? '👤 Personne' : '📍 Lieu' }}
              </span>
            </td>
            <td>{{ e.email || e.address || '—' }}</td>
            <td>{{ e.description || '—' }}</td>
            <td>
              <div class="actions">
                <RouterLink :to="`/entities/${e.id}/edit`" class="btn btn-sm btn-primary">Modifier</RouterLink>
                <button class="btn btn-sm btn-danger" @click="deleteEntity(e.id)">Supprimer</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { RouterLink } from 'vue-router';
import { useEntityStore } from '../stores/entityStore';

const store = useEntityStore();
const search = ref('');
const filterType = ref('');

onMounted(() => store.fetchAll());

watch(filterType, (val) => store.fetchAll(val || null));

const filtered = computed(() =>
  store.entities.filter(e =>
    e.name.toLowerCase().includes(search.value.toLowerCase())
  )
);

const deleteEntity = async (id) => {
  if (!confirm('Supprimer cette entité ?')) return;
  await store.remove(id);
};
</script>
