<template>
  <div>
    <div class="page-header">
      <h1>Matériels</h1>
      <RouterLink to="/materials/new" class="btn btn-primary">+ Nouveau matériel</RouterLink>
    </div>

    <div class="filters">
      <input v-model="search" placeholder="Rechercher..." />
      <select v-model="filterStatus">
        <option value="">Tous les statuts</option>
        <option value="Available">Disponible</option>
        <option value="Assigned">Assigné</option>
        <option value="Under maintenance">En maintenance</option>
      </select>
      <select v-model="filterCategory">
        <option value="">Toutes les catégories</option>
        <option v-for="cat in categories" :key="cat">{{ cat }}</option>
      </select>
    </div>

    <div class="table-container">
      <div v-if="store.loading" class="loading">Chargement...</div>
      <div v-else-if="filtered.length === 0" class="empty-state">
        <p>Aucun matériel trouvé.</p>
        <RouterLink to="/materials/new" class="btn btn-primary">Créer un matériel</RouterLink>
      </div>
      <table v-else>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Catégorie</th>
            <th>Statut</th>
            <th>Assigné à</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="m in filtered" :key="m.id">
            <td>{{ m.name }}</td>
            <td>{{ m.category }}</td>
            <td><span :class="statusBadge(m.status)" class="badge">{{ statusLabel(m.status) }}</span></td>
            <td>
              <span v-if="m.Assignments && m.Assignments.length > 0">
                {{ m.Assignments[0].Entity?.name }}
                <span class="badge badge-gray" style="margin-left:4px">{{ m.Assignments[0].Entity?.type }}</span>
              </span>
              <span v-else class="badge badge-gray">Non assigné</span>
            </td>
            <td>
              <div class="actions">
                <RouterLink :to="`/materials/${m.id}`" class="btn btn-sm btn-secondary">Voir</RouterLink>
                <RouterLink :to="`/materials/${m.id}/edit`" class="btn btn-sm btn-primary">Modifier</RouterLink>
                <button class="btn btn-sm btn-danger" @click="deleteMaterial(m.id)">Supprimer</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import { useMaterialStore } from '../stores/materialStore';

const store = useMaterialStore();
const search = ref('');
const filterStatus = ref('');
const filterCategory = ref('');
const categories = ['Laptop', 'Screen', 'Phone', 'Furniture', 'Other'];

onMounted(() => store.fetchAll());

const filtered = computed(() =>
  store.materials.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.value.toLowerCase());
    const matchStatus = !filterStatus.value || m.status === filterStatus.value;
    const matchCat = !filterCategory.value || m.category === filterCategory.value;
    return matchSearch && matchStatus && matchCat;
  })
);

const statusBadge = (status) => ({
  'badge-green': status === 'Available',
  'badge-blue': status === 'Assigned',
  'badge-yellow': status === 'Under maintenance',
});

const statusLabel = (status) => ({
  Available: 'Disponible',
  Assigned: 'Assigné',
  'Under maintenance': 'En maintenance',
}[status] || status);

const deleteMaterial = async (id) => {
  if (!confirm('Supprimer ce matériel ?')) return;
  await store.remove(id);
};
</script>
