import { computed, reactive } from 'vue';
import {
  fetchPortfolioData,
  createProject as apiCreateProject,
  updateProject as apiUpdateProject,
  deleteProject as apiDeleteProject
} from '../services/api';

const CATEGORIES = ['All', 'Web App', 'UI/UX Design', 'Design System', 'Data & API'];

const state = reactive({
  teamMembers: [],
  categories: CATEGORIES,
  projects: [],
  status: 'idle', // 'idle' | 'loading' | 'success' | 'error'
  errorMessage: '',
  selectedCategory: 'All',
  searchQuery: '',
  activeMember: null,
  activeProject: null,
  simulateMode: 'normal'
});

export function usePortfolio() {
  const filteredProjects = computed(() => {
    const q = state.searchQuery.trim().toLowerCase();
    return state.projects.filter((project) => {
      const matchCategory =
        state.selectedCategory === 'All' ||
        project.category === state.selectedCategory ||
        project.category.startsWith(state.selectedCategory);
      if (!matchCategory) return false;
      if (!q) return true;

      const haystack = [
        project.title,
        project.summary,
        project.category,
        ...project.techStack
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  });

  const activeMemberProjects = computed(() => {
    if (!state.activeMember) return [];
    const memberId = state.activeMember.id;
    return state.projects
      .map((project) => {
        const contribution = project.contributions.find((c) => c.memberId === memberId);
        return contribution ? { project, contribution } : null;
      })
      .filter(Boolean);
  });

  async function loadProjects(mode = 'normal') {
    state.simulateMode = mode;
    state.status = 'loading';
    state.errorMessage = '';

    try {
      const { teamMembers, projects } = await fetchPortfolioData(mode);
      if (teamMembers.length > 0) {
        state.teamMembers = teamMembers;
      }
      state.projects = projects;
      state.status = 'success';
    } catch (err) {
      state.projects = [];
      state.errorMessage =
        err instanceof Error ? err.message : 'Terjadi gangguan saat memuat data portofolio.';
      state.status = 'error';
    }
  }

  async function addProject(payload) {
    const created = await apiCreateProject(payload);
    await loadProjects('normal');
    return created;
  }

  async function editProject(apiId, payload) {
    const updated = await apiUpdateProject(apiId, payload);
    await loadProjects('normal');
    return updated;
  }

  async function removeProject(apiId) {
    const removed = await apiDeleteProject(apiId);
    await loadProjects('normal');
    return removed;
  }

  function setCategory(category) {
    state.selectedCategory = category;
  }

  function resetFilters() {
    state.selectedCategory = 'All';
    state.searchQuery = '';
    if (state.simulateMode === 'empty' || state.simulateMode === 'error') {
      loadProjects('normal');
    }
  }

  function openMemberProjects(memberOrId) {
    if (typeof memberOrId === 'string') {
      state.activeMember = state.teamMembers.find((m) => m.id === memberOrId) || null;
    } else {
      state.activeMember = memberOrId;
    }
  }

  function closeMemberProjects() {
    state.activeMember = null;
  }

  function openProject(project) {
    state.activeMember = null;
    state.activeProject = project;
  }

  function closeProject() {
    state.activeProject = null;
  }

  return {
    state,
    filteredProjects,
    activeMemberProjects,
    loadProjects,
    addProject,
    editProject,
    removeProject,
    setCategory,
    resetFilters,
    openMemberProjects,
    closeMemberProjects,
    openProject,
    closeProject
  };
}
