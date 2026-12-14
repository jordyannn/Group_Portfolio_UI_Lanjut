import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import ProjectsView from '../views/ProjectsView.vue';
import ProjectDetailView from '../views/ProjectDetailView.vue';
import MemberDetailView from '../views/MemberDetailView.vue';
import SafiraDetailView from '../views/SafiraDetailView.vue';
import ContactView from '../views/ContactView.vue';
import TowerStackView from '../components/TowerStackView.vue';

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/projects', name: 'projects', component: ProjectsView },
  { path: '/projects/:id', name: 'project-detail', component: ProjectDetailView },
  { path: '/team/safira', name: 'safira-detail', component: SafiraDetailView },
  { path: '/safira', redirect: '/team/safira' },
  { path: '/team/:id', name: 'member-detail', component: MemberDetailView },
  { path: '/contact', name: 'contact', component: ContactView },
  { path: '/tower', name: 'tower', component: TowerStackView, meta: { hideChrome: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return false;
    }
    return { top: 0 };
  }
});

export default router;
