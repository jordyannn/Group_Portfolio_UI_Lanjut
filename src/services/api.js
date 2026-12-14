/**
 * Real HTTP GET integration with DummyJSON public REST API.
 * Maps external JSON payloads into structured Team Portfolio projects:
 * 1 active example project assigned to Nadya, and the rest marked as Project Title Pending.
 */

const API_ENDPOINT = 'https://dummyjson.com/products?limit=11';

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

    const MARTHA_PROJECTS = [
      {
        title: 'Retail Sales Business Intelligence Dashboard',
        category: 'Data & API',
        year: '2025',
        techStack: ['MySQL', 'Pentaho Data Integration', 'Python', 'Streamlit'],
        summary:
          'End-to-end retail sales BI: star-schema data warehouse, ETL pipeline, data mining, and an interactive Streamlit KPI dashboard.',
        background:
          'Retail transaction data only becomes useful for decisions once it is cleaned, modeled, and measured. The team built a data warehouse from a Kaggle retail dataset enriched with store-location data to track sales, customer, and branch performance.',
        objectives: [
          'Define KPIs using a Balanced Scorecard (Financial & Customer perspectives).',
          'Model a star schema in MySQL and load it through an ETL pipeline in Pentaho.',
          'Visualize KPIs in an interactive Streamlit dashboard.'
        ],
        features: [
          'KPI cards: total revenue, transactions, average order value, top category.',
          'Gender × product category, age-group, and city sales contribution charts.',
          'Sales trend over time, plus K-Means customer segmentation and sales forecasting.'
        ],
        thumbnail: '/foto/martha/projects/retail-bi-dashboard.webp',
        colorThumbnail: true,
        contributions: [
          {
            memberId: 'martha',
            memberName: 'Arvia Marthina Keliduan',
            role: 'KPI & Dashboard Visualization · Academic Project (TUBES DWBI)',
            task: 'Defined the KPIs and built the KPI visualizations for the Streamlit dashboard.'
          }
        ]
      },
      {
        title: 'Market Research & Industry Analysis',
        category: 'Data & API',
        year: '2025',
        techStack: ['Microsoft Excel', 'Microsoft PowerPoint', 'Desk Research', 'Expert Interviews'],
        summary:
          'Multi-industry market research at Central Insight: market sizing, competitor analysis, and key player profiling for client reports.',
        background:
          'Clients needed a clear picture of their markets before making business decisions, from digital services such as ride-hailing, delivery, P2P lending, and crypto to music streaming platforms.',
        objectives: [
          'Size markets and compare competitors with secondary data.',
          'Profile key players through desk research and interviews.',
          'Turn findings into clear, presentation-ready client insights.'
        ],
        features: [
          'Global music streaming platform analysis with subscriber trends and CAGR comparison.',
          'Key player profiles covering products, users, target market, and market share.',
          'Interview recruitment tracking across 9 categories and 20+ industry players.'
        ],
        thumbnail: '/foto/martha/projects/central-insight-research.webp',
        colorThumbnail: true,
        contributions: [
          {
            memberId: 'martha',
            memberName: 'Arvia Marthina Keliduan',
            role: 'Business Analyst Intern · Central Insight',
            task: 'Conducted market research, market sizing, and key player profiling, and prepared analysis slides for client reports.'
          }
        ]
      },
      {
        title: 'Inditrans Company Website',
        category: 'Web App',
        year: '2026',
        techStack: ['WordPress', 'Elementor Pro', 'Envato Elements', 'SEO'],
        summary:
          'Company website for PT. Inditrans Satu Nusantara, a nationwide logistics and cargo company, built and maintained on WordPress and Elementor Pro.',
        background:
          'Inditrans relies on its website to present logistics services, shipping routes, and company updates, and to bring in customers searching for inter-island shipping.',
        objectives: [
          'Build and customize the main company pages.',
          'Keep layouts and visual components consistent across the site.',
          'Improve search visibility for key shipping-route keywords.'
        ],
        features: [
          'Home, About Us, Our Services, and Inditrans Media (news) pages.',
          'Layout and visual component customization with Elementor Pro.',
          'On-page SEO for shipping routes such as Jakarta–Mataram, Kupang, Denpasar, and Flores.'
        ],
        thumbnail: '/foto/martha/projects/inditrans-website.webp',
        colorThumbnail: true,
        contributions: [
          {
            memberId: 'martha',
            memberName: 'Arvia Marthina Keliduan',
            role: 'Web Developer Intern',
            task: 'Developed and customized the Home, About Us, Services, and News pages, and supported SEO for shipping-route keywords.'
          }
        ]
      },
      {
        title: 'Estima Company Profile',
        category: 'Web App',
        year: '2025',
        techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
        summary:
          'Corporate profile website for PT Estima Reka Sakti, an industrial insulation, scaffolding, and plant maintenance contractor, built with GokilTech.',
        background:
          'Estima needed a corporate presence that showcases its large-scale construction projects and engineering services to support credibility and strategic partnerships.',
        objectives: [
          'Present engineering services and project portfolio clearly.',
          'Strengthen credibility with industrial clients and partners.'
        ],
        features: [
          'Service pages: insulation, industrial scaffolding, plant maintenance.',
          'Project portfolio and company values.',
          'Contact and request-a-quote form.'
        ],
        thumbnail: '/foto/martha/projects/estima-company-profile.webp',
        colorThumbnail: true,
        contributions: [
          {
            memberId: 'martha',
            memberName: 'Arvia Marthina Keliduan',
            role: 'System Engineer · GokilTech',
            task: 'Contributed as System Engineer on the website build and handled client communication with PT Estima Reka Sakti.'
          }
        ]
      }
    ];

    // Slot 1–2 dipakai Jordan, Martha mulai dari slot 3.
    const MARTHA_START = 3;

    if (index >= MARTHA_START && index < MARTHA_START + MARTHA_PROJECTS.length) {
      const mp = MARTHA_PROJECTS[index - MARTHA_START];
      return {
        id: `proj-${item.id}`,
        apiId: item.id,
        ...mp,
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
