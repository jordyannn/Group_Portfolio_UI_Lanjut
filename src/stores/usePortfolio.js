import { computed, reactive } from 'vue';
import { fetchTeamProjects } from '../services/api';

const TEAM_MEMBERS = [
  {
    id: 'nadya',
    name: 'Nadya Calystha Andini',
    role: 'Business & System Analyst Enthusiast',
    isPending: false,
    tilt: -3,
    avatar: '/foto/1761567792713.jpeg',
    skills: ['Business Analyst', 'Enterprise Architect', 'UI/UX'],
    tools: ['Visual Paradigm', 'Python', 'Figma', 'Draw.io', 'Jira'],
    bio: 'Menganalisis kebutuhan bisnis, memodelkan arsitektur sistem enterprise, dan merancang alur antarmuka pengguna sebelum masuk ke tahap pengembangan.',
    github: 'https://github.com/nadyacalys',
    linkedin: 'https://www.linkedin.com/in/nadyacal/'
  },
  {
    id: 'jordan',
    name: 'Jordan',
    role: 'Fullstack Software & DevOps Engineer',
    isPending: false,
    tilt: -1.5,
    avatar: '/foto/jordan/profile-editorial.webp',
    skills: ['Fullstack Web Apps', 'Backend APIs', 'Containerized Setups'],
    tools: ['Next.js', '.NET 10', 'Laravel', 'FastAPI', 'PostgreSQL', 'Kubernetes'],
    bio: 'I build fullstack web apps, backend APIs, and containerized setups for real teams.',
    github: 'https://github.com/jordyannn',
    linkedin: 'https://github.com/jordyannn'
  },
  {
    id: 'member-3',
    name: 'To be added',
    role: 'To be added',
    isPending: true,
    tilt: 0,
    avatar: '',
    skills: ['To be added'],
    tools: [],
    bio: 'Profil anggota tim akan segera ditambahkan.',
    github: '',
    linkedin: ''
  },
  {
    id: 'member-4',
    name: 'To be added',
    role: 'To be added',
    isPending: true,
    tilt: 1.5,
    avatar: '',
    skills: ['To be added'],
    tools: [],
    bio: 'Profil anggota tim akan segera ditambahkan.',
    github: '',
    linkedin: ''
  },
  {
    id: 'member-5',
    name: 'To be added',
    role: 'To be added',
    isPending: true,
    tilt: 3,
    avatar: '',
    skills: ['To be added'],
    tools: [],
    bio: 'Profil anggota tim akan segera ditambahkan.',
    github: '',
    linkedin: ''
  }
];

const CATEGORIES = ['All', 'Web App', 'Design System', 'Data & API'];

const state = reactive({
  teamMembers: TEAM_MEMBERS,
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
        state.selectedCategory === 'All' || project.category === state.selectedCategory;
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
      const data = await fetchTeamProjects(mode);
      state.projects = data;
      state.status = 'success';
    } catch (err) {
      state.projects = [];
      state.errorMessage =
        err instanceof Error ? err.message : 'Terjadi gangguan saat memuat data proyek.';
      state.status = 'error';
    }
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
    setCategory,
    resetFilters,
    openMemberProjects,
    closeMemberProjects,
    openProject,
    closeProject
  };
}
