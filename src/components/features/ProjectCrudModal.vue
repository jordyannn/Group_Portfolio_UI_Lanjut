<script setup>
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue';
import { X, Plus, Pencil, Trash2, Check } from 'lucide-vue-next';
import BaseButton from '../base/BaseButton.vue';

const props = defineProps({
  projects: {
    type: Array,
    required: true
  },
  members: {
    type: Array,
    required: true
  },
  onCreate: {
    type: Function,
    required: true
  },
  onUpdate: {
    type: Function,
    required: true
  },
  onDelete: {
    type: Function,
    required: true
  }
});

const emit = defineEmits(['close']);

const mode = ref('create'); // 'create' | 'update' | 'delete'
const selectedApiId = ref('');
const isSubmitting = ref(false);
const feedback = reactive({ type: '', text: '' });

const categoryOptions = ['Web App', 'Design System', 'Data & API', 'Pending'];

const form = reactive({
  title: '',
  category: 'Web App',
  year: '2026',
  ownerSlug: '',
  thumbnail: '',
  techStackText: '',
  summary: '',
  background: '',
  isPending: false
});

const activeMembers = computed(() => props.members.filter((m) => !m.isPending));

const selectedProject = computed(() => {
  return props.projects.find((p) => String(p.apiId) === String(selectedApiId.value)) || null;
});

function clearFeedback() {
  feedback.type = '';
  feedback.text = '';
}

function resetForm() {
  form.title = '';
  form.category = 'Web App';
  form.year = '2026';
  form.ownerSlug = activeMembers.value[0]?.slug || '';
  form.thumbnail = '';
  form.techStackText = '';
  form.summary = '';
  form.background = '';
  form.isPending = false;
}

function hydrateFromProject(proj) {
  if (!proj) return;
  form.title = proj.title || '';
  form.category = proj.category || 'Web App';
  form.year = String(proj.year || '2026');
  form.ownerSlug = proj.ownerSlug || proj.contributions?.[0]?.memberId || '';
  form.thumbnail = proj.thumbnail || '';
  form.techStackText = Array.isArray(proj.techStack)
    ? proj.techStack.filter((t) => t !== 'To be added').join(', ')
    : '';
  form.summary = proj.summary || '';
  form.background = proj.background || '';
  form.isPending = Boolean(proj.isPending);
}

watch(mode, (next) => {
  clearFeedback();
  if (next === 'create') {
    resetForm();
  } else {
    if (!selectedApiId.value && props.projects.length > 0) {
      selectedApiId.value = String(props.projects[0].apiId);
    }
    hydrateFromProject(selectedProject.value);
  }
});

watch(selectedApiId, () => {
  clearFeedback();
  if (mode.value === 'update') {
    hydrateFromProject(selectedProject.value);
  }
});

function buildPayload() {
  const owner = props.members.find(
    (m) => m.slug === form.ownerSlug || m.id === form.ownerSlug
  );
  const techStack = form.techStackText
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    title: form.title.trim(),
    category: form.category,
    year: form.year.trim() || '2026',
    isPending: Boolean(form.isPending),
    userId: owner ? owner.apiId : '',
    ownerSlug: owner ? owner.slug : form.ownerSlug,
    thumbnail: form.thumbnail.trim(),
    techStack: techStack.length ? techStack : ['To be added'],
    summary: form.summary.trim(),
    background: form.background.trim(),
    objectives: selectedProject.value && mode.value === 'update'
      ? selectedProject.value.objectives || []
      : [],
    features: selectedProject.value && mode.value === 'update'
      ? selectedProject.value.features || []
      : [],
    contributions: owner
      ? [
          {
            userId: owner.apiId,
            memberSlug: owner.slug,
            memberName: owner.name,
            role: owner.role,
            task: form.summary.trim() || `Kontribusi pada ${form.title.trim()}.`
          }
        ]
      : []
  };
}

async function handleSubmit() {
  clearFeedback();

  if (mode.value === 'delete') {
    if (!selectedApiId.value) {
      feedback.type = 'error';
      feedback.text = 'Pilih proyek yang ingin dihapus.';
      return;
    }
    isSubmitting.value = true;
    try {
      await props.onDelete(selectedApiId.value);
      feedback.type = 'success';
      feedback.text = 'Proyek berhasil dihapus dari MockAPI.';
      selectedApiId.value = props.projects[0] ? String(props.projects[0].apiId) : '';
    } catch (err) {
      feedback.type = 'error';
      feedback.text = err instanceof Error ? err.message : 'Gagal menghapus proyek.';
    } finally {
      isSubmitting.value = false;
    }
    return;
  }

  if (!form.title.trim()) {
    feedback.type = 'error';
    feedback.text = 'Judul proyek wajib diisi.';
    return;
  }

  if (mode.value === 'update' && !selectedApiId.value) {
    feedback.type = 'error';
    feedback.text = 'Pilih proyek yang ingin diperbarui.';
    return;
  }

  isSubmitting.value = true;
  try {
    const payload = buildPayload();
    if (mode.value === 'create') {
      await props.onCreate(payload);
      feedback.type = 'success';
      feedback.text = 'Proyek baru berhasil ditambahkan ke MockAPI.';
      resetForm();
    } else {
      await props.onUpdate(selectedApiId.value, payload);
      feedback.type = 'success';
      feedback.text = 'Perubahan proyek berhasil disimpan ke MockAPI.';
    }
  } catch (err) {
    feedback.type = 'error';
    feedback.text = err instanceof Error ? err.message : 'Permintaan gagal dikirim ke MockAPI.';
  } finally {
    isSubmitting.value = false;
  }
}

function onKeydown(e) {
  if (e.key === 'Escape') {
    emit('close');
  }
}

onMounted(() => {
  resetForm();
  window.addEventListener('keydown', onKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <div
    class="modal-backdrop"
    role="dialog"
    aria-modal="true"
    aria-label="Manage Projects CRUD"
    @click.self="emit('close')"
  >
    <div class="modal-panel">
      <header class="modal-header">
        <div>
          <h2 class="modal-title">Manage Projects</h2>
          <p class="modal-sub">Create, update, atau hapus data proyek langsung di MockAPI.</p>
        </div>
        <button
          type="button"
          class="close-btn"
          aria-label="Close modal"
          @click="emit('close')"
        >
          <X :size="20" :stroke-width="1.6" />
        </button>
      </header>

      <div class="modal-body" data-lenis-prevent>
        <!-- Mode Switcher Tabs -->
        <div class="mode-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            class="mode-tab"
            :class="{ 'is-active': mode === 'create' }"
            :aria-selected="mode === 'create'"
            @click="mode = 'create'"
          >
            <Plus :size="18" :stroke-width="1.9" />
            <span>Create</span>
          </button>
          <button
            type="button"
            role="tab"
            class="mode-tab"
            :class="{ 'is-active': mode === 'update' }"
            :aria-selected="mode === 'update'"
            @click="mode = 'update'"
          >
            <Pencil :size="18" :stroke-width="1.9" />
            <span>Update</span>
          </button>
          <button
            type="button"
            role="tab"
            class="mode-tab"
            :class="{ 'is-active': mode === 'delete' }"
            :aria-selected="mode === 'delete'"
            @click="mode = 'delete'"
          >
            <Trash2 :size="18" :stroke-width="1.9" />
            <span>Delete</span>
          </button>
        </div>

        <form class="crud-form" @submit.prevent="handleSubmit">
          <!-- Target selector for Update / Delete -->
          <div v-if="mode === 'update' || mode === 'delete'" class="field-group">
            <label for="crud-select-project" class="field-label">Select Project</label>
            <select
              id="crud-select-project"
              v-model="selectedApiId"
              class="field-input"
            >
              <option value="" disabled>Pilih proyek...</option>
              <option
                v-for="proj in projects"
                :key="proj.id"
                :value="String(proj.apiId)"
              >
                #{{ proj.apiId }} — {{ proj.title }} ({{ proj.category }})
              </option>
            </select>
          </div>

          <!-- Delete confirmation summary -->
          <div v-if="mode === 'delete' && selectedProject" class="delete-preview">
            <p class="delete-title">{{ selectedProject.title }}</p>
            <p class="delete-meta">
              {{ selectedProject.category }} · {{ selectedProject.year }} · ID {{ selectedProject.apiId }}
            </p>
            <p class="delete-warn">
              Tindakan ini akan memanggil HTTP DELETE ke MockAPI dan tidak bisa dibatalkan.
            </p>
          </div>

          <!-- Create / Update Fields -->
          <template v-if="mode !== 'delete'">
            <div class="field-group">
              <label for="crud-title" class="field-label">Title</label>
              <input
                id="crud-title"
                v-model="form.title"
                type="text"
                class="field-input"
                placeholder="Nama proyek"
                required
              />
            </div>

            <div class="field-row">
              <div class="field-group">
                <label for="crud-category" class="field-label">Category</label>
                <select id="crud-category" v-model="form.category" class="field-input">
                  <option v-for="cat in categoryOptions" :key="cat" :value="cat">
                    {{ cat }}
                  </option>
                </select>
              </div>

              <div class="field-group">
                <label for="crud-year" class="field-label">Year</label>
                <input
                  id="crud-year"
                  v-model="form.year"
                  type="text"
                  class="field-input"
                  placeholder="2026"
                />
              </div>
            </div>

            <div class="field-row">
              <div class="field-group">
                <label for="crud-owner" class="field-label">Assigned Member</label>
                <select id="crud-owner" v-model="form.ownerSlug" class="field-input">
                  <option value="">Tidak ditentukan</option>
                  <option v-for="m in members" :key="m.id" :value="m.slug">
                    {{ m.name }}
                  </option>
                </select>
              </div>

              <div class="field-group">
                <label for="crud-stack" class="field-label">Tech Stack (pisahkan dengan koma)</label>
                <input
                  id="crud-stack"
                  v-model="form.techStackText"
                  type="text"
                  class="field-input"
                  placeholder="Vue 3, Figma, Python"
                />
              </div>
            </div>

            <div class="field-group">
              <label for="crud-thumb" class="field-label">Thumbnail URL</label>
              <input
                id="crud-thumb"
                v-model="form.thumbnail"
                type="text"
                class="field-input"
                placeholder="https://... atau /foto/..."
              />
            </div>

            <div class="field-row">
              <div class="field-group">
                <label for="crud-summary" class="field-label">Summary</label>
                <textarea
                  id="crud-summary"
                  v-model="form.summary"
                  rows="3"
                  class="field-input field-textarea"
                  placeholder="Ringkasan singkat proyek"
                ></textarea>
              </div>

              <div class="field-group">
                <label for="crud-bg" class="field-label">Background (opsional)</label>
                <textarea
                  id="crud-bg"
                  v-model="form.background"
                  rows="3"
                  class="field-input field-textarea"
                  placeholder="Latar belakang masalah"
                ></textarea>
              </div>
            </div>

            <label class="checkbox-row">
              <input v-model="form.isPending" type="checkbox" />
              <span>Tandai sebagai pending</span>
            </label>
          </template>

          <p
            v-if="feedback.text"
            class="feedback-msg"
            :class="`is-${feedback.type}`"
            role="status"
          >
            <Check v-if="feedback.type === 'success'" :size="18" :stroke-width="1.8" />
            <span>{{ feedback.text }}</span>
          </p>

          <div class="form-actions">
            <BaseButton variant="outline" size="lg" class="action-btn-lg" @click="emit('close')">
              Cancel
            </BaseButton>
            <BaseButton
              type="submit"
              variant="primary"
              size="lg"
              class="action-btn-lg"
              :disabled="isSubmitting"
            >
              {{
                isSubmitting
                  ? 'Saving...'
                  : mode === 'create'
                    ? 'Create Project'
                    : mode === 'update'
                      ? 'Save Changes'
                      : 'Delete Project'
              }}
            </BaseButton>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background-color: rgba(17, 17, 17, 0.5);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.modal-panel {
  width: 100%;
  max-width: 920px;
  max-height: 92vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-card);
  box-shadow: 0 32px 76px rgba(17, 17, 17, 0.2);
}

.modal-header {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 24px 32px;
  background-color: var(--bg-surface);
  border-bottom: 1px solid var(--border-hairline);
}

.modal-title {
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: var(--ink-primary);
}

.modal-sub {
  margin-top: 4px;
  font-size: 14px;
  color: var(--ink-muted);
}

.close-btn {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  border: 1px solid var(--border-hairline);
  background-color: var(--bg-surface);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-primary);
  cursor: pointer;
  flex-shrink: 0;
}

.close-btn:hover {
  background-color: var(--bg-subtle);
}

.modal-body {
  flex: 1;
  overflow-y: auto;
  padding: 28px 32px 32px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.modal-body > * {
  flex-shrink: 0;
}

.mode-tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  padding: 6px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
}

.mode-tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 20px;
  border-radius: var(--radius-pill);
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  color: var(--ink-secondary);
  cursor: pointer;
  transition: all 0.2s var(--ease-editorial);
}

.mode-tab:hover:not(.is-active) {
  color: var(--ink-primary);
}

.mode-tab.is-active {
  background-color: var(--ink-primary);
  color: var(--bg-surface);
}

.crud-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--ink-primary);
}

.field-input {
  width: 100%;
  padding: 13px 16px;
  border-radius: 12px;
  border: 1px solid var(--border-hairline);
  background-color: var(--bg-canvas);
  font-family: inherit;
  font-size: 15px;
  color: var(--ink-primary);
  transition: border-color 0.2s, background-color 0.2s;
}

.field-input:focus {
  outline: none;
  border-color: var(--ink-primary);
  background-color: var(--bg-surface);
}

.field-textarea {
  resize: vertical;
  min-height: 96px;
}

.checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  color: var(--ink-secondary);
  cursor: pointer;
}

.checkbox-row input[type='checkbox'] {
  width: 18px;
  height: 18px;
  accent-color: var(--ink-primary);
}

.delete-preview {
  padding: 20px 22px;
  border-radius: 14px;
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-strong);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.delete-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--ink-primary);
}

.delete-meta {
  font-size: 14px;
  color: var(--ink-muted);
}

.delete-warn {
  margin-top: 8px;
  font-size: 14px;
  color: var(--ink-secondary);
}

.feedback-msg {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  border: 1px solid var(--border-strong);
  background-color: var(--bg-subtle);
  color: var(--ink-primary);
}

.feedback-msg.is-error {
  border-color: var(--ink-primary);
}

.form-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid var(--border-hairline);
}

.action-btn-lg {
  min-height: 52px;
  padding: 14px 30px;
  font-size: 15px;
  font-weight: 600;
}

@media (max-width: 720px) {
  .modal-header {
    padding: 20px;
  }

  .modal-body {
    padding: 20px;
  }

  .field-row {
    grid-template-columns: 1fr;
  }

  .form-actions {
    flex-direction: column-reverse;
  }

  .action-btn-lg {
    width: 100%;
  }
}
</style>
