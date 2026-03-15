<template>
  <div>
    <div class="page-header">
      <h1>Détail du matériel</h1>
      <div class="actions">
        <RouterLink :to="`/materials/${id}/edit`" class="btn btn-primary">Modifier</RouterLink>
        <RouterLink to="/materials" class="btn btn-secondary">← Retour</RouterLink>
      </div>
    </div>

    <div v-if="store.loading" class="loading">Chargement...</div>

    <template v-else-if="store.currentMaterial">
      <!-- Info card -->
      <div class="detail-card">
        <h2>Informations</h2>
        <div class="detail-grid">
          <div class="detail-item"><label>Nom</label><p>{{ store.currentMaterial.name }}</p></div>
          <div class="detail-item"><label>Catégorie</label><p>{{ store.currentMaterial.category }}</p></div>
          <div class="detail-item"><label>Numéro de série</label><p>{{ store.currentMaterial.serial_number }}</p></div>
          <div class="detail-item"><label>Date d'achat</label><p>{{ store.currentMaterial.purchase_date }}</p></div>
          <div class="detail-item">
            <label>Statut</label>
            <p><span :class="statusBadge(store.currentMaterial.status)" class="badge">{{ statusLabel(store.currentMaterial.status) }}</span></p>
          </div>
          <div class="detail-item"><label>Notes</label><p>{{ store.currentMaterial.notes || '—' }}</p></div>
        </div>
      </div>

      <!-- Current assignment -->
      <div class="detail-card">
        <h2>Assignation actuelle</h2>
        <div v-if="currentAssignment">
          <div class="detail-grid">
            <div class="detail-item"><label>Entité</label><p>{{ currentAssignment.Entity?.name }}</p></div>
            <div class="detail-item"><label>Type</label><p>{{ currentAssignment.Entity?.type }}</p></div>
            <div class="detail-item"><label>Depuis le</label><p>{{ currentAssignment.start_date }}</p></div>
          </div>
          <button class="btn btn-warning" style="margin-top:16px" @click="handleUnassign">Désassigner</button>
        </div>
        <div v-else>
          <p style="color:#64748b;margin-bottom:16px">Aucune assignation active.</p>
          <button class="btn btn-primary" @click="showAssignModal = true">Assigner</button>
        </div>
      </div>

      <!-- History -->
      <div class="detail-card">
        <h2>Historique des assignations</h2>
        <div v-if="store.assignments.length === 0" class="empty-state" style="padding:24px">
          <p>Aucun historique.</p>
        </div>
        <table v-else>
          <thead>
            <tr>
              <th>Entité</th>
              <th>Type</th>
              <th>Début</th>
              <th>Fin</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="a in store.assignments" :key="a.id">
              <td>{{ a.Entity?.name }}</td>
              <td>{{ a.Entity?.type }}</td>
              <td>{{ a.start_date }}</td>
              <td>{{ a.end_date || '— (actif)' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <!-- Assign Modal -->
    <div v-if="showAssignModal" class="modal-overlay" @click.self="showAssignModal = false">
      <div class="modal">
        <h2>Assigner le matériel</h2>
        <div v-if="assignError" class="alert alert-error">{{ assignError }}</div>
        <div class="form-group">
          <label>Entité</label>
          <select v-model="assignForm.entity_id">
            <option value="">-- Choisir une entité --</option>
            <option v-for="e in entityStore.entities" :key="e.id" :value="e.id">
              {{ e.name }} ({{ e.type }})
            </option>
          </select>
        </div>
        <div class="form-group">
          <label>Date de début</label>
          <input type="date" v-model="assignForm.start_date" />
        </div>
        <div class="form-actions">
          <button class="btn btn-primary" @click="handleAssign">Confirmer</button>
          <button class="btn btn-secondary" @click="showAssignModal = false">Annuler</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { useMaterialStore } from '../stores/materialStore';
import { useEntityStore } from '../stores/entityStore';
import { useAssignmentStore } from '../stores/assignmentStore';

const route = useRoute();
const id = route.params.id;
const store = useMaterialStore();
const entityStore = useEntityStore();
const assignmentStore = useAssignmentStore();

const showAssignModal = ref(false);
const assignError = ref('');
const assignForm = ref({ entity_id: '', start_date: new Date().toISOString().split('T')[0] });

onMounted(async () => {
  await store.fetchById(id);
  await store.fetchAssignments(id);
  await entityStore.fetchAll();
});

const currentAssignment = computed(() => store.assignments.find(a => !a.end_date));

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

const handleAssign = async () => {
  assignError.value = '';
  if (!assignForm.value.entity_id || !assignForm.value.start_date) {
    assignError.value = 'Veuillez remplir tous les champs.';
    return;
  }
  try {
    await assignmentStore.assign({ material_id: id, ...assignForm.value });
    showAssignModal.value = false;
    await store.fetchById(id);
    await store.fetchAssignments(id);
  } catch (e) {
    assignError.value = e.message;
  }
};

const handleUnassign = async () => {
  if (!confirm('Désassigner ce matériel ?')) return;
  await assignmentStore.unassign(currentAssignment.value.id);
  await store.fetchById(id);
  await store.fetchAssignments(id);
};
</script>
