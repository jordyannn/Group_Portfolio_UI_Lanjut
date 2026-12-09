<script setup>
import { reactive, ref } from 'vue';
import { ArrowLeft, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-vue-next';

const teamEmail = 'hello@group4.id';
const copied = ref(false);
const submitted = ref(false);
const errorText = ref('');

const form = reactive({
  name: '',
  email: '',
  inquiry: ''
});

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(teamEmail);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2000);
  } catch {
    copied.value = false;
  }
}

function handleSubmit() {
  errorText.value = '';

  if (!form.name.trim() || !form.email.trim() || !form.inquiry.trim()) {
    errorText.value = 'Lengkapi nama, alamat surel, dan isi pertanyaan sebelum mengirim.';
    return;
  }

  submitted.value = true;
}

function resetForm() {
  form.name = '';
  form.email = '';
  form.inquiry = '';
  errorText.value = '';
  submitted.value = false;
}
</script>

<template>
  <section class="page-section">
    <div class="container contact-container">
      <RouterLink to="/" class="back-link">
        <ArrowLeft :size="15" :stroke-width="1.6" />
        <span>Back to Home</span>
      </RouterLink>

      <div class="contact-layout">
        <div class="contact-info">
          <p class="eyebrow">Contact Us</p>
          <h1 class="page-title">Mulai percakapan dengan tim</h1>
          <p class="page-lead">
            Isi formulir di samping untuk kebutuhan proyek, kolaborasi, atau pertanyaan teknis.
            Anda juga dapat menyalin surel tim secara langsung.
          </p>

          <div class="direct-card">
            <div class="email-row">
              <div>
                <span class="email-label">Team Email</span>
                <p class="email-value">{{ teamEmail }}</p>
              </div>

              <button type="button" class="copy-btn" @click="copyEmail">
                <Check v-if="copied" :size="15" :stroke-width="1.6" />
                <Copy v-else :size="15" :stroke-width="1.6" />
                <span>{{ copied ? 'Copied' : 'Copy' }}</span>
              </button>
            </div>

            <div class="social-links">
              <a :href="`mailto:${teamEmail}`" class="social-item">
                <Mail :size="15" :stroke-width="1.6" />
                <span>Email</span>
                <ArrowUpRight :size="14" :stroke-width="1.6" class="arrow" />
              </a>
              <a
                href="https://github.com/group4-id"
                target="_blank"
                rel="noreferrer"
                class="social-item"
              >
                <Github :size="15" :stroke-width="1.6" />
                <span>GitHub</span>
                <ArrowUpRight :size="14" :stroke-width="1.6" class="arrow" />
              </a>
              <a
                href="https://linkedin.com/company/group4-id"
                target="_blank"
                rel="noreferrer"
                class="social-item"
              >
                <Linkedin :size="15" :stroke-width="1.6" />
                <span>LinkedIn</span>
                <ArrowUpRight :size="14" :stroke-width="1.6" class="arrow" />
              </a>
            </div>
          </div>
        </div>

        <div class="form-card">
          <div v-if="submitted" class="success-panel">
            <div class="success-icon">
              <Check :size="20" :stroke-width="1.6" />
            </div>
            <h2 class="success-title">Pesan tercatat</h2>
            <p class="success-desc">
              Terima kasih, {{ form.name }}. Pertanyaan Anda sudah kami terima dan akan ditindaklanjuti
              ke {{ form.email }}.
            </p>
            <button type="button" class="reset-btn" @click="resetForm">
              Send Another Inquiry
            </button>
          </div>

          <form v-else class="inquiry-form" novalidate @submit.prevent="handleSubmit">
            <div class="field-group">
              <label for="contact-name" class="field-label">Name</label>
              <input
                id="contact-name"
                v-model="form.name"
                type="text"
                class="field-input"
                placeholder="Nama lengkap Anda"
                required
              />
            </div>

            <div class="field-group">
              <label for="contact-email" class="field-label">Email</label>
              <input
                id="contact-email"
                v-model="form.email"
                type="email"
                class="field-input"
                placeholder="nama@perusahaan.com"
                required
              />
            </div>

            <div class="field-group">
              <label for="contact-inquiry" class="field-label">Inquiry</label>
              <textarea
                id="contact-inquiry"
                v-model="form.inquiry"
                rows="5"
                class="field-input field-textarea"
                placeholder="Jelaskan ruang lingkup proyek, jadwal, atau pertanyaan Anda."
                required
              ></textarea>
            </div>

            <p v-if="errorText" class="form-error" role="alert">{{ errorText }}</p>

            <button type="submit" class="submit-btn">
              <span>Send Inquiry</span>
              <Send :size="15" :stroke-width="1.6" />
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page-section {
  padding-block: 48px 96px;
}

.contact-container {
  max-width: 1080px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-secondary);
  margin-bottom: 28px;
}

.back-link:hover {
  color: var(--ink-primary);
}

.contact-layout {
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 48px;
  align-items: start;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.eyebrow {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-muted);
}

.page-title {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.08;
}

.page-lead {
  font-size: 15px;
  line-height: 1.65;
  color: var(--ink-secondary);
  max-width: 44ch;
}

.direct-card {
  margin-top: 12px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-card);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.email-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border-hairline);
}

.email-label {
  font-size: 12px;
  color: var(--ink-muted);
}

.email-value {
  font-size: 17px;
  font-weight: 600;
  color: var(--ink-primary);
}

.copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-hairline);
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-primary);
}

.copy-btn:hover {
  border-color: var(--ink-primary);
}

.social-links {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.social-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 9px 10px;
  border-radius: 10px;
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
  font-size: 13px;
  font-weight: 500;
}

.social-item:hover {
  border-color: var(--ink-primary);
}

.arrow {
  margin-left: auto;
  color: var(--ink-muted);
}

.form-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-card);
  padding: 28px;
}

.inquiry-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-primary);
}

.field-input {
  width: 100%;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid var(--border-hairline);
  background-color: var(--bg-canvas);
  font-family: inherit;
  font-size: 14px;
  color: var(--ink-primary);
  transition: border-color 0.2s;
}

.field-input:focus {
  outline: none;
  border-color: var(--ink-primary);
  background-color: var(--bg-surface);
}

.field-textarea {
  resize: vertical;
  min-height: 120px;
}

.form-error {
  font-size: 13px;
  color: var(--ink-primary);
  padding: 10px 12px;
  border-radius: 10px;
  background-color: var(--bg-subtle);
  border: 1px solid var(--ink-primary);
}

.submit-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 20px;
  border-radius: var(--radius-pill);
  background-color: var(--ink-primary);
  color: var(--bg-surface);
  font-size: 14px;
  font-weight: 500;
  transition: opacity 0.2s;
}

.submit-btn:hover {
  opacity: 0.88;
}

.success-panel {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 0;
}

.success-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background-color: var(--ink-primary);
  color: var(--bg-surface);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.success-title {
  font-size: 20px;
  font-weight: 700;
}

.success-desc {
  font-size: 14px;
  line-height: 1.6;
  color: var(--ink-secondary);
}

.reset-btn {
  margin-top: 6px;
  padding: 10px 16px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-strong);
  font-size: 13px;
  font-weight: 500;
}

@media (max-width: 860px) {
  .contact-layout {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

@media (max-width: 540px) {
  .social-links {
    grid-template-columns: 1fr;
  }
}
</style>
