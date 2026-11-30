<script setup>
defineProps({
  name: {
    type: String,
    required: true,
  },
  photo: {
    type: String,
    default: '',
  },
  variant: {
    type: Number,
    default: 1,
  },
  hologram: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div class="portrait-wrap" :class="{ 'is-hologram': hologram }">
    <img
      v-if="photo"
      :src="photo"
      :alt="`${name} portrait`"
      class="portrait-img"
    />
    <!-- Editorial monochrome silhouette placeholder until real photos are added -->
    <svg
      v-else
      viewBox="0 0 320 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="portrait-svg"
      role="img"
      :aria-label="`${name} monochrome portrait placeholder`"
    >
      <defs>
        <linearGradient :id="`figGrad-${variant}-${hologram ? 'h' : 'c'}`" x1="160" y1="40" x2="160" y2="380" gradientUnits="userSpaceOnUse">
          <stop offset="0%" :stop-color="hologram ? '#1C2C3A' : '#E8E8E4'" stop-opacity="0.96" />
          <stop offset="55%" :stop-color="hologram ? '#274359' : '#B5B5B0'" stop-opacity="0.88" />
          <stop offset="100%" :stop-color="hologram ? '#58A6E4' : '#3A3A3D'" stop-opacity="0.18" />
        </linearGradient>
        <radialGradient :id="`rimLight-${variant}-${hologram ? 'h' : 'c'}`" cx="50%" cy="28%" r="48%">
          <stop offset="0%" :stop-color="hologram ? '#BCE4FF' : '#FFFFFF'" stop-opacity="0.32" />
          <stop offset="100%" :stop-color="hologram ? '#87CEFA' : '#111111'" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- Subtle rim glow -->
      <circle cx="160" cy="140" r="130" :fill="`url(#rimLight-${variant}-${hologram ? 'h' : 'c'})`" />

      <!-- Distinct minimal editorial silhouettes per member -->
      <g v-if="variant === 1">
        <ellipse cx="160" cy="112" rx="40" ry="48" :fill="`url(#figGrad-${variant}-${hologram ? 'h' : 'c'})`" />
        <path d="M74 378C76 266 106 206 160 206C214 206 244 266 246 378H74Z" :fill="`url(#figGrad-${variant}-${hologram ? 'h' : 'c'})`" />
      </g>
      <g v-else-if="variant === 2">
        <path d="M122 108C122 76 139 58 160 58C181 58 198 76 198 108C198 142 183 164 160 164C137 164 122 142 122 108Z" :fill="`url(#figGrad-${variant}-${hologram ? 'h' : 'c'})`" />
        <path d="M114 102C114 68 136 48 160 48C184 48 206 68 206 102V168C206 175 200 182 192 182H128C120 182 114 175 114 168V102Z" :fill="`url(#figGrad-${variant}-${hologram ? 'h' : 'c'})`" opacity="0.45" />
        <path d="M82 378C86 268 112 204 160 204C208 204 234 268 238 378H82Z" :fill="`url(#figGrad-${variant}-${hologram ? 'h' : 'c'})`" />
      </g>
      <g v-else-if="variant === 3">
        <ellipse cx="160" cy="114" rx="38" ry="46" :fill="`url(#figGrad-${variant}-${hologram ? 'h' : 'c'})`" />
        <circle cx="160" cy="70" r="18" :fill="`url(#figGrad-${variant}-${hologram ? 'h' : 'c'})`" opacity="0.7" />
        <path d="M86 378C88 262 114 202 160 202C206 202 232 262 234 378H86Z" :fill="`url(#figGrad-${variant}-${hologram ? 'h' : 'c'})`" />
      </g>
      <g v-else-if="variant === 4">
        <ellipse cx="160" cy="110" rx="39" ry="47" :fill="`url(#figGrad-${variant}-${hologram ? 'h' : 'c'})`" />
        <path d="M116 106C116 70 135 50 160 50C185 50 204 70 204 106L212 196H108L116 106Z" :fill="`url(#figGrad-${variant}-${hologram ? 'h' : 'c'})`" opacity="0.4" />
        <path d="M78 378C82 264 110 206 160 206C210 206 238 264 242 378H78Z" :fill="`url(#figGrad-${variant}-${hologram ? 'h' : 'c'})`" />
      </g>
      <g v-else>
        <ellipse cx="160" cy="112" rx="41" ry="47" :fill="`url(#figGrad-${variant}-${hologram ? 'h' : 'c'})`" />
        <path d="M70 378C74 260 104 202 160 202C216 202 246 260 250 378H70Z" :fill="`url(#figGrad-${variant}-${hologram ? 'h' : 'c'})`" />
      </g>

      <!-- Subtle optical contour line -->
      <line
        x1="160"
        y1="38"
        x2="160"
        y2="378"
        :stroke="hologram ? 'rgba(135, 206, 250, 0.22)' : 'rgba(255, 255, 255, 0.08)'"
        stroke-width="1"
        stroke-dasharray="3 5"
      />
    </svg>
  </div>
</template>

<style scoped>
.portrait-wrap {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;
}

.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  filter: grayscale(100%) contrast(1.06);
  transition: transform 520ms var(--ease-editorial);
}

.portrait-wrap.is-hologram .portrait-img {
  mix-blend-mode: multiply;
  opacity: 0.88;
  filter: grayscale(100%) contrast(1.1) drop-shadow(0 0 18px rgba(88, 166, 228, 0.25));
}

.portrait-svg {
  width: 88%;
  height: 92%;
  display: block;
}
</style>
