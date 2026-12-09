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
