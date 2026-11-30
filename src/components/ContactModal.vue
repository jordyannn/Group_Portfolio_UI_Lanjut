<script setup>
import { ref } from 'vue'

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  member: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close'])

const copied = ref(false)

function getEmail() {
  return props.member ? props.member.email : 'hello@studio05.design'
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(getEmail())
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    // Fallback ignored if clipboard permission unavailable
  }
}
</script>

<template>
  <Transition name="modal-fade">
    <div
      v-if="open"
      class="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      @click.self="emit('close')"
    >
      <div class="modal-card">
        <div class="modal-head">
          <p class="modal-eyebrow">Direct Inquiry</p>
          <button
            type="button"
            class="close-btn"
            aria-label="Close contact dialog"
            @click="emit('close')"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4 4L12 12M12 4L4 12"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </div>

        <h2 id="contact-modal-title" class="modal-title">
          {{ member ? `Connect with ${member.name}` : 'Connect with Studio 05' }}
        </h2>
        <p class="modal-desc">
          {{
            member
              ? `${member.role} · ${member.location}`
              : 'Five-person design & engineering collective.'
          }}
        </p>

        <div class="email-box">
          <span class="email-text">{{ getEmail() }}</span>
          <button type="button" class="copy-btn" @click="copyEmail">
            {{ copied ? 'Copied' : 'Copy' }}
          </button>
        </div>

        <a :href="`mailto:${getEmail()}`" class="primary-action">
          <span>Open Mail Client</span>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </a>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background-color: rgba(17, 17, 17, 0.28);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.modal-card {
  width: 100%;
  max-width: 420px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: 20px;
  padding: 24px;
}

.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.modal-eyebrow {
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-muted);
}

.close-btn {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-secondary);
}

.close-btn:hover {
  background-color: var(--bg-subtle);
  color: var(--ink-primary);
}

.modal-title {
  margin-top: 14px;
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 400;
  font-size: 32px;
  line-height: 1.1;
  color: var(--ink-primary);
}

.modal-desc {
  margin-top: 6px;
  font-size: 13px;
  color: var(--ink-muted);
}

.email-box {
  margin-top: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 12px;
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
}

.email-text {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-primary);
  overflow: hidden;
  text-overflow: ellipsis;
}

.copy-btn {
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-secondary);
  padding: 4px 10px;
  border-radius: 999px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
}

.copy-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink-primary);
}

.primary-action {
  margin-top: 16px;
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 18px;
  border-radius: 999px;
  background-color: var(--ink-primary);
  color: var(--bg-surface);
  font-size: 13px;
  font-weight: 500;
}

.primary-action:hover {
  opacity: 0.9;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 240ms var(--ease-editorial);
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>
