<template>
  <div class="absolute inset-[-14px] pointer-events-none select-none z-10 flex items-center justify-center" :class="customClass">
    <svg 
      viewBox="0 0 200 200" 
      class="w-full h-full text-gold-500/80 animate-spin-slow"
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="goldWreathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#dfce90" />
          <stop offset="50%" stop-color="#c5a059" />
          <stop offset="100%" stop-color="#ad8542" />
        </linearGradient>
      </defs>

      <!-- Delicate Outer Ring Guideline -->
      <circle cx="100" cy="100" r="88" stroke="url(#goldWreathGradient)" stroke-width="0.7" stroke-dasharray="3 3" opacity="0.6" />

      <!-- Top Flower Cluster -->
      <g transform="translate(100, 12)">
        <circle cx="0" cy="0" r="3.5" fill="#ffffff" stroke="url(#goldWreathGradient)" stroke-width="1.2" />
        <circle cx="0" cy="0" r="1.5" fill="#c5a059" />
        <!-- Small Petals -->
        <path d="M0 -3C-2 -7 2 -7 0 -3Z" fill="url(#goldWreathGradient)" opacity="0.85" />
        <path d="M-3 0C-7 -2 -7 2 -3 0Z" fill="url(#goldWreathGradient)" opacity="0.85" />
        <path d="M3 0C7 -2 7 2 3 0Z" fill="url(#goldWreathGradient)" opacity="0.85" />
        <path d="M0 3C-2 7 2 7 0 3Z" fill="url(#goldWreathGradient)" opacity="0.85" />
        <!-- Leaves -->
        <path d="M-5 -2C-11 -4 -13 2 -7 3Z" fill="url(#goldWreathGradient)" opacity="0.65" />
        <path d="M5 -2C11 -4 13 2 7 3Z" fill="url(#goldWreathGradient)" opacity="0.65" />
      </g>

      <!-- Bottom Flower Cluster -->
      <g transform="translate(100, 188) rotate(180)">
        <circle cx="0" cy="0" r="3.5" fill="#ffffff" stroke="url(#goldWreathGradient)" stroke-width="1.2" />
        <circle cx="0" cy="0" r="1.5" fill="#c5a059" />
        <path d="M0 -3C-2 -7 2 -7 0 -3Z" fill="url(#goldWreathGradient)" opacity="0.85" />
        <path d="M-3 0C-7 -2 -7 2 -3 0Z" fill="url(#goldWreathGradient)" opacity="0.85" />
        <path d="M3 0C7 -2 7 2 3 0Z" fill="url(#goldWreathGradient)" opacity="0.85" />
        <path d="M0 3C-2 7 2 7 0 3Z" fill="url(#goldWreathGradient)" opacity="0.85" />
        <path d="M-5 -2C-11 -4 -13 2 -7 3Z" fill="url(#goldWreathGradient)" opacity="0.65" />
        <path d="M5 -2C11 -4 13 2 7 3Z" fill="url(#goldWreathGradient)" opacity="0.65" />
      </g>

      <!-- Left Flower Cluster -->
      <g transform="translate(12, 100) rotate(-90)">
        <circle cx="0" cy="0" r="3.2" fill="#ffffff" stroke="url(#goldWreathGradient)" stroke-width="1" />
        <circle cx="0" cy="0" r="1.2" fill="#c5a059" />
        <path d="M-4 -2C-9 -4 -11 2 -6 3Z" fill="url(#goldWreathGradient)" opacity="0.65" />
        <path d="M4 -2C9 -4 11 2 6 3Z" fill="url(#goldWreathGradient)" opacity="0.65" />
      </g>

      <!-- Right Flower Cluster -->
      <g transform="translate(188, 100) rotate(90)">
        <circle cx="0" cy="0" r="3.2" fill="#ffffff" stroke="url(#goldWreathGradient)" stroke-width="1" />
        <circle cx="0" cy="0" r="1.2" fill="#c5a059" />
        <path d="M-4 -2C-9 -4 -11 2 -6 3Z" fill="url(#goldWreathGradient)" opacity="0.65" />
        <path d="M4 -2C9 -4 11 2 6 3Z" fill="url(#goldWreathGradient)" opacity="0.65" />
      </g>

      <!-- Diagonal Leaf Pairs around the wreath -->
      <!-- Top-Right -->
      <g transform="translate(162, 38) rotate(45)">
        <path d="M0 0C-4 -6 2 -10 6 -4Z" fill="url(#goldWreathGradient)" opacity="0.6" />
        <path d="M0 0C4 -6 10 -2 4 4Z" fill="url(#goldWreathGradient)" opacity="0.5" />
        <circle cx="2" cy="-6" r="1" fill="#c5a059" />
      </g>
      <!-- Bottom-Right -->
      <g transform="translate(162, 162) rotate(135)">
        <path d="M0 0C-4 -6 2 -10 6 -4Z" fill="url(#goldWreathGradient)" opacity="0.6" />
        <path d="M0 0C4 -6 10 -2 4 4Z" fill="url(#goldWreathGradient)" opacity="0.5" />
        <circle cx="2" cy="-6" r="1" fill="#c5a059" />
      </g>
      <!-- Bottom-Left -->
      <g transform="translate(38, 162) rotate(-135)">
        <path d="M0 0C-4 -6 2 -10 6 -4Z" fill="url(#goldWreathGradient)" opacity="0.6" />
        <path d="M0 0C4 -6 10 -2 4 4Z" fill="url(#goldWreathGradient)" opacity="0.5" />
        <circle cx="2" cy="-6" r="1" fill="#c5a059" />
      </g>
      <!-- Top-Left -->
      <g transform="translate(38, 38) rotate(-45)">
        <path d="M0 0C-4 -6 2 -10 6 -4Z" fill="url(#goldWreathGradient)" opacity="0.6" />
        <path d="M0 0C4 -6 10 -2 4 4Z" fill="url(#goldWreathGradient)" opacity="0.5" />
        <circle cx="2" cy="-6" r="1" fill="#c5a059" />
      </g>
    </svg>
  </div>
</template>

<script setup>
defineProps({
  customClass: {
    type: String,
    default: ''
  }
})
</script>
