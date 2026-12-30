/**
 * Live REST API integration with MockAPI.io (2 relational resources: users & Projects).
 * Joins project contributions with user profiles via userId / memberSlug so both
 * resources stay synchronized dynamically.
 */

const DEFAULT_BASE_URL = 'https://6b1271e9346a7b14ea75052f.mockapi.io';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || DEFAULT_BASE_URL).replace(/\/$/, '');
const USERS_ENDPOINT = (import.meta.env.VITE_USERS_ENDPOINT || 'users').replace(/^\//, '');
const PROJECTS_ENDPOINT = (import.meta.env.VITE_PROJECTS_ENDPOINT || 'Projects').replace(/^\//, '');

const DEFAULT_TILTS = [-3, -1.5, 0, 1.5, 3];

function normalizeUser(raw, index) {
  const slug = String(raw.slug || raw.id || `member-${index + 1}`).toLowerCase();
  const isPending = Boolean(raw.isPending);

  return {
    id: slug,
    apiId: String(raw.id ?? index + 1),
    slug,
    name: raw.name || 'To be added',
    role: raw.role || 'To be added',
    location: raw.location || 'Jakarta, ID',
    isPending,
    tilt: typeof raw.tilt === 'number' ? raw.tilt : (DEFAULT_TILTS[index] ?? 0),
    avatar: raw.avatar || '',
    avatarPosition: raw.avatarPosition || '',
    skills: Array.isArray(raw.skills) && raw.skills.length ? raw.skills : ['To be added'],
    tools: Array.isArray(raw.tools) ? raw.tools : [],
    bio: raw.bio || 'Profil anggota tim akan segera ditambahkan.',
    github: raw.github || '',
    linkedin: raw.linkedin || '',
    email: raw.email || '',
    experiences: Array.isArray(raw.experiences) ? raw.experiences : [],
    certifications: Array.isArray(raw.certifications) ? raw.certifications : []
  };
}

function normalizeProject(raw, usersByApiId, usersBySlug) {
  const rawContributions = Array.isArray(raw.contributions) ? raw.contributions : [];

  const contributions = rawContributions
    .map((contrib) => {
      const byApiId = contrib.userId != null ? usersByApiId.get(String(contrib.userId)) : null;
      const bySlug = contrib.memberSlug
        ? usersBySlug.get(String(contrib.memberSlug).toLowerCase())
        : contrib.memberId
          ? usersBySlug.get(String(contrib.memberId).toLowerCase())
          : null;
      const matchedUser = byApiId || bySlug || null;

      return {
        userId: matchedUser ? matchedUser.apiId : String(contrib.userId || ''),
        memberId: matchedUser
          ? matchedUser.id
          : String(contrib.memberSlug || contrib.memberId || '').toLowerCase(),
        memberName: matchedUser ? matchedUser.name : contrib.memberName || 'Anggota Tim',
        role: contrib.role || (matchedUser ? matchedUser.role : ''),
        task: contrib.task || contrib.contribution || ''
      };
    })
    .filter((c) => c.memberId);

  const owner =
    (raw.userId != null ? usersByApiId.get(String(raw.userId)) : null) ||
    (raw.ownerSlug ? usersBySlug.get(String(raw.ownerSlug).toLowerCase()) : null) ||
    null;

  return {
    id: `proj-${raw.id}`,
    slug: raw.slug ? String(raw.slug) : '',
    apiId: String(raw.id),
    userId: owner ? owner.apiId : String(raw.userId || ''),
    ownerSlug: owner ? owner.slug : String(raw.ownerSlug || '').toLowerCase(),
    title: raw.title || 'Project Title Pending',
    category: raw.category || 'Pending',
    year: String(raw.year || '2026'),
    isPending: Boolean(raw.isPending),
    summary: raw.summary || 'Detail proyek akan segera ditambahkan setelah tahap perancangan selesai.',
    background: raw.background || '',
    objectives: Array.isArray(raw.objectives) ? raw.objectives : [],
    features: Array.isArray(raw.features) ? raw.features : [],
    techStack: Array.isArray(raw.techStack) && raw.techStack.length ? raw.techStack : ['To be added'],
    thumbnail: raw.thumbnail || '',
    colorThumbnail: raw.colorThumbnail !== false,
    repoUrl: raw.repoUrl || '',
    demoUrl: raw.demoUrl || '',
    designUrl: raw.designUrl || '',
    contributions
  };
}

async function fetchJsonWithFallback(primaryPath, fallbackPath = null) {
  const response = await fetch(`${API_BASE_URL}/${primaryPath}`);
  if (response.ok) {
    return response.json();
  }

  if (response.status === 404 && fallbackPath && fallbackPath !== primaryPath) {
    const fallbackResponse = await fetch(`${API_BASE_URL}/${fallbackPath}`);
    if (fallbackResponse.ok) {
      return fallbackResponse.json();
    }
    throw new Error(`Permintaan API gagal dengan status ${fallbackResponse.status}.`);
  }

  throw new Error(`Permintaan API gagal dengan status ${response.status}.`);
}

/**
 * Fetches live users and projects from MockAPI.io and joins their relations.
 * @param {'normal' | 'loading' | 'error' | 'empty'} simulateMode
 */
export async function fetchPortfolioData(simulateMode = 'normal') {
  if (simulateMode === 'loading') {
    await new Promise((resolve) => setTimeout(resolve, 1400));
    return { teamMembers: [], projects: [] };
  }

  if (simulateMode === 'error') {
    await new Promise((resolve) => setTimeout(resolve, 450));
    throw new Error('Gagal mengambil data dari endpoint MockAPI (HTTP 503 Simulasi).');
  }

  const [rawUsers, rawProjects] = await Promise.all([
    fetchJsonWithFallback(USERS_ENDPOINT, 'users'),
    fetchJsonWithFallback(PROJECTS_ENDPOINT, 'projects')
  ]);

  const userItems = Array.isArray(rawUsers) ? rawUsers : [];
  const teamMembers = userItems.map((u, idx) => normalizeUser(u, idx));

  if (simulateMode === 'empty') {
    return { teamMembers, projects: [] };
  }

  const usersByApiId = new Map(teamMembers.map((u) => [u.apiId, u]));
  const usersBySlug = new Map(teamMembers.map((u) => [u.slug, u]));

  const projectItems = Array.isArray(rawProjects) ? rawProjects : [];
  const projects = projectItems.map((p) => normalizeProject(p, usersByApiId, usersBySlug));

  return { teamMembers, projects };
}

/**
 * Backward-compatible helper returning only the mapped project list.
 * @param {'normal' | 'loading' | 'error' | 'empty'} simulateMode
 */
export async function fetchTeamProjects(simulateMode = 'normal') {
  const { projects } = await fetchPortfolioData(simulateMode);
  return projects;
}

async function requestWithFallback(method, pathSuffix, body = null) {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' }
  };
  if (body !== null) {
    options.body = JSON.stringify(body);
  }

  const primaryUrl = `${API_BASE_URL}/${PROJECTS_ENDPOINT}${pathSuffix}`;
  const response = await fetch(primaryUrl, options);
  if (response.ok) {
    return response.json();
  }

  if (response.status === 404 && PROJECTS_ENDPOINT !== 'projects') {
    const fallbackUrl = `${API_BASE_URL}/projects${pathSuffix}`;
    const fallbackResponse = await fetch(fallbackUrl, options);
    if (fallbackResponse.ok) {
      return fallbackResponse.json();
    }
    throw new Error(`Permintaan ${method} gagal dengan status ${fallbackResponse.status}.`);
  }

  throw new Error(`Permintaan ${method} gagal dengan status ${response.status}.`);
}

export async function createProject(payload) {
  return requestWithFallback('POST', '', payload);
}

export async function updateProject(apiId, payload) {
  return requestWithFallback('PUT', `/${encodeURIComponent(apiId)}`, payload);
}

export async function deleteProject(apiId) {
  return requestWithFallback('DELETE', `/${encodeURIComponent(apiId)}`);
}
