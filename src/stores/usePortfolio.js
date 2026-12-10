import { computed, reactive } from 'vue';
import { fetchTeamProjects } from '../services/api';
import { safiraProfile, safiraProjects } from '../data/safiraData';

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
    id: 'martha',
    name: 'Arvia Marthina Keliduan',
    role: 'Business Intelligence & Data Enthusiast',
    isPending: false,
    tilt: 0,
    avatar: '/foto/martha/profile.webp',
    skills: [
      'Business & Data Analysis',
      'Web Development & Operations',
      'IT & Business Operations Support'
    ],
    tools: ['Microsoft Excel', 'Power BI', 'WordPress', 'Elementor Pro', 'Figma', 'GitHub'],
    bio: 'Information Systems student at Telkom University with experience in business analysis, logistics administration, web development, and IT support. Interested in Business Intelligence and improving business processes through data and technology.',
    github: 'https://github.com/arviamartha',
    linkedin: 'https://www.linkedin.com/in/arvia-marthina-264173143/',
    // Opsional — section "Work Experience" cuma muncul kalau array ini ada isinya.
    experiences: [
      {
        id: 'central-insight',
        company: 'Central Insight',
        position: 'Business Analyst Intern',
        period: 'Jul 2025 – Sep 2025',
        type: 'Internship',
        description:
          'Multi-industry market research and business analysis to support client business decisions.',
        responsibilities: [
          'Conducted market research and market sizing across industries such as construction, ride-hailing, delivery, used cars, P2P lending, and cryptocurrency.',
          'Researched company profiles, industry conditions, and competitive landscapes.',
          'Processed and interpreted research data into business insights.',
          'Participated in interviews, transcription, and information gathering.',
          'Contributed to final client reports.'
        ],
        skills: ['Business Analysis', 'Market Research', 'Market Sizing', 'Reporting']
      },
      {
        id: 'seafreight-admin',
        company: 'PT. Samudera Satu Nusantara',
        position: 'Logistics Administration Intern',
        period: 'Jul 2026 – Present',
        type: 'Internship',
        description:
          'Supported seafreight logistics operations through shipment administration, documentation, monitoring, and coordination.',
        responsibilities: [
          'Managed shipment data and records.',
          'Organized shipping documentation.',
          'Monitored shipment progress.',
          'Prepared administrative and shipment reports.',
          'Coordinated with relevant stakeholders.',
          'Managed operational records and archives.'
        ],
        skills: ['Logistics Administration', 'Shipment Documentation', 'Operational Reporting']
      },
      {
        id: 'webdev-it-support',
        company: 'PT. Inditrans Satu Nusantara',
        position: 'Web Developer Intern & IT Support',
        period: 'Jul 2026 – Present',
        type: 'Internship',
        description:
          'Website development, SEO, digital content, and IT support for a nationwide logistics and cargo company.',
        responsibilities: [
          'Developed and managed WordPress pages (Home, About Us, Services, News).',
          'Customized website layouts using Elementor Pro and Envato Elements.',
          'Supported SEO implementation for shipping-route target keywords.',
          'Assisted with IT troubleshooting and maintenance.',
          'Supported Instagram and Threads content activities.'
        ],
        skills: ['WordPress', 'Elementor Pro', 'SEO Fundamentals', 'IT Support']
      },
      {
        id: 'gokiltech',
        company: 'GokilTech',
        position: 'Customer Relation Management & System Engineer',
        period: '2024 – Present',
        type: 'Tech Community',
        description:
          'Jakarta-based developer community building custom web, mobile, and AI software for clients. Handles client relations and contributes as System Engineer on GokilTech projects.',
        responsibilities: [
          'Managed client communication and relationships across GokilTech projects.',
          'Contributed as System Engineer on client website projects, including the PT Estima Reka Sakti company profile.'
        ],
        skills: ['Client Relations', 'System Engineering', 'Website Development']
      },
      {
        id: 'laboratory-assistant',
        company: 'Telkom University',
        position: 'Laboratory Assistant',
        period: 'Even Semester 2024/2025 & 2025/2026',
        type: 'Academic',
        description:
          'Practicum assistant for Sistem Basis Data (2024/2025, rated "Baik Sekali") and Manajemen Proyek Sistem Informasi (2025/2026).',
        responsibilities: [
          'Assisted lecturers and guided students during practical sessions.',
          'Developed practical modules and learning materials.',
          'Prepared assignments, evaluations, and quizzes.'
        ],
        skills: ['Teaching Assistance', 'Module Development', 'Documentation']
      }
    ],
    // Opsional — section "Certifications & Training" cuma muncul kalau array ini ada isinya.
    certifications: [
      {
        id: 'asprak-mpsi',
        title: 'Practicum Assistant — Manajemen Proyek Sistem Informasi',
        issuer: 'Telkom University Jakarta',
        date: '2026',
        type: 'Award',
        url: '/foto/martha/documents/asprak-mpsi-2026.pdf'
      },
      {
        id: 'coursera-wordpress',
        title: 'Build a Free Website with WordPress',
        issuer: 'Coursera Project Network',
        date: 'Aug 2026',
        type: 'Certificate',
        url: 'https://coursera.org/verify/LTF68YG8YQZA'
      },
      {
        id: 'asprak-sbd',
        title: 'Practicum Assistant — Sistem Basis Data',
        issuer: 'Telkom University Jakarta',
        date: '2025',
        type: 'Award',
        url: '/foto/martha/documents/asprak-sbd-2025.pdf'
      },
      {
        id: 'sap-adse-2024',
        title: 'ASEAN Data Science Explorers 2024 — SAP Analytics Cloud & SAP Build Apps',
        issuer: 'SAP & ASEAN Foundation',
        date: 'May 2024',
        type: 'Training',
        url: '/foto/martha/documents/sap-adse-2024.pdf'
      }
    ]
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
  safiraProfile
];

const CATEGORIES = ['All', 'Web App', 'UI/UX Design', 'Design System', 'Data & API'];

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
      const data = await fetchTeamProjects(mode);
      state.projects = mode === 'normal' ? [...data, ...safiraProjects] : data;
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
