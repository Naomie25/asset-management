import { createRouter, createWebHistory } from 'vue-router';
import MaterialsView from '../views/MaterialsView.vue';
import MaterialDetailView from '../views/MaterialDetailView.vue';
import MaterialFormView from '../views/MaterialFormView.vue';
import EntitiesView from '../views/EntitiesView.vue';
import EntityFormView from '../views/EntityFormView.vue';

const routes = [
  { path: '/', redirect: '/materials' },
  { path: '/materials', component: MaterialsView },
  { path: '/materials/new', component: MaterialFormView },
  { path: '/materials/:id', component: MaterialDetailView },
  { path: '/materials/:id/edit', component: MaterialFormView },
  { path: '/entities', component: EntitiesView },
  { path: '/entities/new', component: EntityFormView },
  { path: '/entities/:id/edit', component: EntityFormView },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
