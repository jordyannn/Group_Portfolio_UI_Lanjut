/**
 * Real HTTP GET integration with DummyJSON public REST API.
 * Maps external JSON payloads into structured Team Portfolio projects:
 * 1 active example project assigned to Nadya, and the rest marked as Project Title Pending.
 */

const API_ENDPOINT = 'https://dummyjson.com/products?limit=6';

const PRIMARY_PROJECT = {
  title: 'Sistem Analisis Kebutuhan & Prototipe UI',
  category: 'Design System',
  year: '2026',
  isPending: false,
  techStack: ['Visual Paradigm', 'Figma', 'Draw.io', 'Python', 'Jira'],
  summary:
    'Pemetaan proses bisnis, perancangan arsitektur sistem enterprise, dan prototipe antarmuka pengguna untuk sistem manajemen terpadu.',
  background:
    'Tim membutuhkan dokumentasi alur bisnis, diagram arsitektur, dan prototipe antarmuka yang selaras sebelum memulai implementasi kode.',
  objectives: [
    'Menyusun model proses bisnis dan diagram UML yang jelas menggunakan Visual Paradigm dan Draw.io.',
    'Menghasilkan prototipe UI interaktif di Figma beserta pelacakan backlog pekerjaan di Jira.'
  ],
  features: [
    'Pemodelan BPMN dan Use Case Diagram untuk seluruh modul inti.',
    'Perancangan arsitektur enterprise dan struktur alur data sistem.',
    'Prototipe desain antarmuka responsif di Figma siap serah terima ke tim pengembang.'
  ],
  contributions: [
    {
      memberId: 'nadya',
      memberName: 'Nadya Calystha Andini',
      role: 'Business & System Analyst Enthusiast',
      task: 'Menyusun analisis kebutuhan bisnis, memodelkan arsitektur enterprise di Visual Paradigm dan Draw.io, merancang prototipe UI di Figma, serta mengelola backlog di Jira.'
    }
  ]
};

/**
 * Fetches live data from DummyJSON and maps it to team project objects.
 * @param {'normal' | 'loading' | 'error' | 'empty'} simulateMode
 */
export async function fetchTeamProjects(simulateMode = 'normal') {
  if (simulateMode === 'loading') {
    await new Promise((resolve) => setTimeout(resolve, 1400));
    return [];
  }

  if (simulateMode === 'error') {
    await new Promise((resolve) => setTimeout(resolve, 450));
    throw new Error('Gagal mengambil data dari endpoint DummyJSON (HTTP 503 Simulasi).');
  }

  const response = await fetch(API_ENDPOINT);

  if (!response.ok) {
    throw new Error(`Permintaan API gagal dengan status ${response.status}.`);
  }

  const payload = await response.json();

  if (simulateMode === 'empty') {
    return [];
  }

  const items = Array.isArray(payload.products) ? payload.products : [];

  return items.map((item, index) => {
    if (index === 0) {
      const JORDAN_PROJECTS = [
      {
        title: 'Fin.IQ — AI Wealth Management',
        category: 'Data & API',
        year: '2026',
        summary: 'Multi-account double-entry financial intelligence platform with AI advisor prompting, Redis caching, and Kubernetes (K3s) microservices.',
        background: 'Built with Next.js 15, TypeScript, Drizzle ORM, PostgreSQL, Redis, and automated GitHub Actions CI/CD to K3s.',
        objectives: [
          'Provide real-time double-entry financial tracking and milestone projections.',
          'Automate microservices deployment with K3s HPA and Playwright E2E tests.'
        ],
        features: [
          'Multi-account ledger & analytics dashboard',
          'Contextual AI financial advisor',
          'Automated K3s CI/CD pipeline'
        ],
        techStack: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Redis', 'Kubernetes'],
        thumbnail: '/foto/jordan/fin-iq-dashboard.png',
        contributions: [
          {
            memberId: 'jordan',
            memberName: 'Jordan',
            role: 'Lead Fullstack & DevOps Architect',
            contribution: 'Designed the microservices architecture, database schema, AI advisor integration, and K3s CI/CD pipeline.'
          }
        ]
      },
      {
        title: 'LPS Workflow Management',
        category: 'Web App',
        year: '2026',
        summary: 'Institutional application lifecycle monitoring dashboard built with .NET 10 Web API, EF Core, MySQL 8.0, and Next.js 16.',
        background: 'Adheres to the LPS Corporate Operations Design System with OpenAPI/Swagger contracts and keyboard-navigable popovers.',
        objectives: [
          'Streamline institutional project lifecycle tracking across departments.',
          'Deliver clean OpenAPI/Swagger contracts and accessible UI controls.'
        ],
        features: [
          'Institutional lifecycle monitoring dashboard',
          'RESTful .NET 10 Web API with Swagger',
          'Keyboard-navigable auto-flip popovers'
        ],
        techStack: ['.NET 10 Web API', 'EF Core', 'MySQL 8.0', 'Next.js 16', 'Tailwind CSS'],
        thumbnail: '/foto/jordan/lps-workflow.png',
        contributions: [
          {
            memberId: 'jordan',
            memberName: 'Jordan',
            role: 'Fullstack Engineer',
            contribution: 'Built both the .NET 10 Web API backend and Next.js 16 frontend dashboard.'
          }
        ]
      },
      {
        title: 'KWU-BRREAD — 3D Bakery Platform',
        category: 'Design System',
        year: '2025',
        summary: 'Artisan bakery e-commerce platform featuring real-time Three.js 3D product rendering, interactive Bread Builder, and security hardening.',
        background: 'Combines Laravel 13, Three.js PBR shaders, Alpine.js, Tailwind CSS v4, and Supabase PostgreSQL with pentest hardening.',
        objectives: [
          'Deliver an interactive 3D product showcase and customizer.',
          'Harden endpoints against parameter tampering and abuse.'
        ],
        features: [
          'Real-time Three.js 3D bread showcase',
          'Interactive Bread Builder customizer',
          'Full backoffice suite (Orders, MRP, Sales, HR)'
        ],
        techStack: ['Laravel 13', 'Three.js', 'Alpine.js', 'Tailwind CSS v4', 'Supabase'],
        thumbnail: '/foto/jordan/kwu-brread-3d.png',
        contributions: [
          {
            memberId: 'jordan',
            memberName: 'Jordan',
            role: 'Fullstack Creative Technologist',
            contribution: 'Implemented Three.js 3D rendering, backoffice modules, and security hardening.'
          }
        ]
      }
    ];

    if (index >= 1 && index <= JORDAN_PROJECTS.length) {
      const jp = JORDAN_PROJECTS[index - 1];
      return {
        id: `proj-${item.id}`,
        apiId: item.id,
        ...jp,
        isPending: false
      };
    }

    return {
        id: `proj-${item.id}`,
        apiId: item.id,
        title: PRIMARY_PROJECT.title,
        category: PRIMARY_PROJECT.category,
        year: PRIMARY_PROJECT.year,
        isPending: false,
        summary: PRIMARY_PROJECT.summary,
        background: PRIMARY_PROJECT.background,
        objectives: PRIMARY_PROJECT.objectives,
        features: PRIMARY_PROJECT.features,
        techStack: PRIMARY_PROJECT.techStack,
        thumbnail: item.thumbnail || (item.images && item.images[0]) || '',
        contributions: PRIMARY_PROJECT.contributions
      };
    }

    const JORDAN_PROJECTS = [
      {
        title: 'Fin.IQ — AI Wealth Management',
        category: 'Data & API',
        year: '2026',
        summary: 'Multi-account double-entry financial intelligence platform with AI advisor prompting, Redis caching, and Kubernetes (K3s) microservices.',
        background: 'Built with Next.js 15, TypeScript, Drizzle ORM, PostgreSQL, Redis, and automated GitHub Actions CI/CD to K3s.',
        objectives: [
          'Provide real-time double-entry financial tracking and milestone projections.',
          'Automate microservices deployment with K3s HPA and Playwright E2E tests.'
        ],
        features: [
          'Multi-account ledger & analytics dashboard',
          'Contextual AI financial advisor',
          'Automated K3s CI/CD pipeline'
        ],
        techStack: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Redis', 'Kubernetes'],
        thumbnail: '/foto/jordan/fin-iq-dashboard.png',
        contributions: [
          {
            memberId: 'jordan',
            memberName: 'Jordan',
            role: 'Lead Fullstack & DevOps Architect',
            contribution: 'Designed the microservices architecture, database schema, AI advisor integration, and K3s CI/CD pipeline.'
          }
        ]
      },
      {
        title: 'LPS Workflow Management',
        category: 'Web App',
        year: '2026',
        summary: 'Institutional application lifecycle monitoring dashboard built with .NET 10 Web API, EF Core, MySQL 8.0, and Next.js 16.',
        background: 'Adheres to the LPS Corporate Operations Design System with OpenAPI/Swagger contracts and keyboard-navigable popovers.',
        objectives: [
          'Streamline institutional project lifecycle tracking across departments.',
          'Deliver clean OpenAPI/Swagger contracts and accessible UI controls.'
        ],
        features: [
          'Institutional lifecycle monitoring dashboard',
          'RESTful .NET 10 Web API with Swagger',
          'Keyboard-navigable auto-flip popovers'
        ],
        techStack: ['.NET 10 Web API', 'EF Core', 'MySQL 8.0', 'Next.js 16', 'Tailwind CSS'],
        thumbnail: '/foto/jordan/lps-workflow.png',
        contributions: [
          {
            memberId: 'jordan',
            memberName: 'Jordan',
            role: 'Fullstack Engineer',
            contribution: 'Built both the .NET 10 Web API backend and Next.js 16 frontend dashboard.'
          }
        ]
      },
      {
        title: 'KWU-BRREAD — 3D Bakery Platform',
        category: 'Design System',
        year: '2025',
        summary: 'Artisan bakery e-commerce platform featuring real-time Three.js 3D product rendering, interactive Bread Builder, and security hardening.',
        background: 'Combines Laravel 13, Three.js PBR shaders, Alpine.js, Tailwind CSS v4, and Supabase PostgreSQL with pentest hardening.',
        objectives: [
          'Deliver an interactive 3D product showcase and customizer.',
          'Harden endpoints against parameter tampering and abuse.'
        ],
        features: [
          'Real-time Three.js 3D bread showcase',
          'Interactive Bread Builder customizer',
          'Full backoffice suite (Orders, MRP, Sales, HR)'
        ],
        techStack: ['Laravel 13', 'Three.js', 'Alpine.js', 'Tailwind CSS v4', 'Supabase'],
        thumbnail: '/foto/jordan/kwu-brread-3d.png',
        contributions: [
          {
            memberId: 'jordan',
            memberName: 'Jordan',
            role: 'Fullstack Creative Technologist',
            contribution: 'Implemented Three.js 3D rendering, backoffice modules, and security hardening.'
          }
        ]
      }
    ];

    if (index >= 1 && index <= JORDAN_PROJECTS.length) {
      const jp = JORDAN_PROJECTS[index - 1];
      return {
        id: `proj-${item.id}`,
        apiId: item.id,
        ...jp,
        isPending: false
      };
    }

    return {
      id: `proj-${item.id}`,
      apiId: item.id,
      title: 'Project Title Pending',
      category: 'Pending',
      year: '2026',
      isPending: true,
      summary: 'Detail proyek akan segera ditambahkan setelah tahap perancangan selesai.',
      background: '',
      objectives: [],
      features: [],
      techStack: ['To be added'],
      thumbnail: '',
      contributions: []
    };
  });
}
