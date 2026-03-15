import { defineStore } from 'pinia';
import api from '../api';

export const useAssignmentStore = defineStore('assignments', {
  state: () => ({
    loading: false,
    error: null,
  }),

  actions: {
    async assign(payload) {
      this.loading = true;
      try {
        const { data } = await api.post('/assignments', payload);
        return data;
      } catch (e) {
        throw new Error(e.response?.data?.error || e.message);
      } finally {
        this.loading = false;
      }
    },

    async unassign(assignmentId) {
      this.loading = true;
      try {
        const { data } = await api.put(`/assignments/${assignmentId}/unassign`);
        return data;
      } catch (e) {
        throw new Error(e.response?.data?.error || e.message);
      } finally {
        this.loading = false;
      }
    },
  },
});
