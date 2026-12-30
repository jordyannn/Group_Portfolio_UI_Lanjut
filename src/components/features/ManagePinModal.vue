<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import { Eye, EyeOff, X, AlertCircle } from 'lucide-vue-next';

const props = defineProps({
  onVerify: {
    type: Function,
    required: true
  }
});

const emit = defineEmits(['close', 'unlocked']);

const pinInput = ref('');
const showPin = ref(false);
const errorMessage = ref('');
const inputEl = ref(null);

function handleSubmit() {
  errorMessage.value = '';
  const ok = props.onVerify(pinInput.value);
  if (ok) {
    pinInput.value = '';
    emit('unlocked');
  } else {
    errorMessage.value = 'PIN salah. Silakan coba lagi.';
    pinInput.value = '';
    nextTick(() => {
      inputEl.value?.focus();
    });
  }
}

function onKeydown(e) {
  if (e.key === 'Escape') {
    emit('close');
  }
}

onMounted(() => {
  nextTick(() => {
    inputEl.value?.focus();
  });
  window.addEventListener('keydown', onKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <div
    class="pin-backdrop"
    role="dialog"
    aria-modal="true"
    aria-label="Masukkan PIN Manage Projects"
    @click.self="emit('close')"
  >
    <div class="pin-panel">
      <button
        type="button"
        class="close-btn"
        aria-label="Tutup modal PIN"
        @click="emit('close')"
      >
        <X :size="20" :stroke-width="1.6" />
      </button>

      <h2 class="pin-title">Akses Manage Projects</h2>
      <p class="pin-sub">
        Masukkan PIN akses tim untuk menambah, mengubah, atau menghapus data proyek.
      </p>

      <form class="pin-form" @submit.prevent="handleSubmit">
        <label for="manage-pin-input" class="pin-label">PIN Akses</label>
        <div class="pin-input-wrap">
          <input
            id="manage-pin-input"
            ref="inputEl"
            v-model="pinInput"
            :type="showPin ? 'text' : 'password'"
            inputmode="numeric"
            autocomplete="off"
            class="pin-input"
            placeholder="••••"
            required
          />
          <button
            type="button"
            class="toggle-visibility-btn"
            :aria-label="showPin ? 'Sembunyikan PIN' : 'Lihat PIN'"
            @click="showPin = !showPin"
          >
            <EyeOff v-if="showPin" :size="18" :stroke-width="1.6" />
            <Eye v-else :size="18" :stroke-width="1.6" />
          </button>
        </div>

        <p v-if="errorMessage" class="pin-error" role="alert">
          <AlertCircle :size="16" :stroke-width="1.7" />
          <span>{{ errorMessage }}</span>
        </p>

        <div class="pin-actions">
          <button type="button" class="btn-outline-lg" @click="emit('close')">
            Batal
          </button>
          <button type="submit" class="btn-primary-lg">
            Buka Manage
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.pin-backdrop {
  position: fixed;
  inset: 0;
  z-index: 70;
  background-color: rgba(17, 17, 17, 0.5);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.pin-panel {
  position: relative;
  width: 100%;
  max-width: 460px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-card);
  box-shadow: 0 28px 68px rgba(17, 17, 17, 0.2);
  padding: 36px 32px 32px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.close-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid var(--border-hairline);
  background-color: var(--bg-surface);
  color: var(--ink-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s var(--ease-editorial);
}

.close-btn:hover {
  background-color: var(--bg-subtle);
}

.pin-title {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: var(--ink-primary);
  line-height: 1.2;
}

.pin-sub {
  margin-top: 8px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--ink-muted);
}

.pin-form {
  width: 100%;
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.pin-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-primary);
}

.pin-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.pin-input {
  width: 100%;
  height: 56px;
  padding: 0 52px 0 18px;
  border-radius: 12px;
  border: 1px solid var(--border-strong);
  background-color: var(--bg-canvas);
  font-family: inherit;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.22em;
  color: var(--ink-primary);
  transition: border-color 0.2s, background-color 0.2s;
}

.pin-input::placeholder {
  letter-spacing: 0.24em;
  color: var(--ink-subtle);
}

.pin-input:focus {
  outline: none;
  border-color: var(--ink-primary);
  background-color: var(--bg-surface);
}

.toggle-visibility-btn {
  position: absolute;
  right: 10px;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: none;
  background: transparent;
  color: var(--ink-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.toggle-visibility-btn:hover {
  color: var(--ink-primary);
  background-color: var(--bg-subtle);
}

.pin-error {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 10px;
  background-color: var(--bg-subtle);
  border: 1px solid var(--ink-primary);
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-primary);
}

.pin-actions {
  margin-top: 8px;
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 12px;
}

.btn-primary-lg,
.btn-outline-lg {
  height: 50px;
  padding: 0 22px;
  border-radius: var(--radius-pill);
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s, border-color 0.2s, background-color 0.2s;
}

.btn-primary-lg {
  background-color: var(--ink-primary);
  border: 1px solid var(--ink-primary);
  color: var(--bg-surface);
}

.btn-primary-lg:hover {
  opacity: 0.88;
}

.btn-outline-lg {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-strong);
  color: var(--ink-primary);
}

.btn-outline-lg:hover {
  border-color: var(--ink-primary);
  background-color: var(--bg-subtle);
}

@media (max-width: 480px) {
  .pin-panel {
    padding: 28px 20px 24px;
  }

  .pin-actions {
    grid-template-columns: 1fr;
  }
}
</style>
