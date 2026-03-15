import { defineStore } from 'pinia';
import api from '../api';

export const useMaterialStore = defineStore('materials', {
  state: () => ({
    materials: [],
    currentMaterial: null,
    assignments: [],
    loading: false,
    error: null,
  }),

  actions: {
    async fetchAll() {
      this.loading = true;
      try {
        const { data } = await api.get('/materials');
        this.materials = data;
      } catch (e) {
        this.error = e.response?.data?.error || e.message;
      } finally {
        this.loading = false;
      }
    },

    async fetchById(id) {
      this.loading = true;
      try {
        const { data } = await api.get(`/materials/${id}`);
        this.currentMaterial = data;
      } catch (e) {
        this.error = e.response?.data?.error || e.message;
      } finally {
        this.loading = false;
      }
    },

    async create(payload) {
      const { data } = await api.post('/materials', payload);
      this.materials.push(data);
      return data;
    },

    async update(id, payload) {
      const { data } = await api.put(`/materials/${id}`, payload);
      const idx = this.materials.findIndex(m => m.id === id);
      if (idx !== -1) this.materials[idx] = data;
      return data;
    },

    async remove(id) {
      await api.delete(`/materials/${id}`);
      this.materials = this.materials.filter(m => m.id !== id);
    },

    async fetchAssignments(id) {
      const { data } = await api.get(`/materials/${id}/assignments`);
      this.assignments = data;
    },
  },
});
