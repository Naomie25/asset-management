import { defineStore } from 'pinia';
import api from '../api';

export const useEntityStore = defineStore('entities', {
  state: () => ({
    entities: [],
    currentEntity: null,
    loading: false,
    error: null,
  }),

  actions: {
    async fetchAll(type = null) {
      this.loading = true;
      try {
        const params = type ? { type } : {};
        const { data } = await api.get('/entities', { params });
        this.entities = data;
      } catch (e) {
        this.error = e.response?.data?.error || e.message;
      } finally {
        this.loading = false;
      }
    },

    async fetchById(id) {
      this.loading = true;
      try {
        const { data } = await api.get(`/entities/${id}`);
        this.currentEntity = data;
      } catch (e) {
        this.error = e.response?.data?.error || e.message;
      } finally {
        this.loading = false;
      }
    },

    async create(payload) {
      const { data } = await api.post('/entities', payload);
      this.entities.push(data);
      return data;
    },

    async update(id, payload) {
      const { data } = await api.put(`/entities/${id}`, payload);
      const idx = this.entities.findIndex(e => e.id === id);
      if (idx !== -1) this.entities[idx] = data;
      return data;
    },

    async remove(id) {
      await api.delete(`/entities/${id}`);
      this.entities = this.entities.filter(e => e.id !== id);
    },
  },
});
