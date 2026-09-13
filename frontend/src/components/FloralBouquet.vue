<template>
  <div class="flex items-center justify-center select-none pointer-events-none" :class="customClass">
    <svg 
      :width="computedWidth" 
      :height="computedHeight" 
      viewBox="0 0 120 40" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      class="text-gold-500 transition-all duration-300"
    >
      <defs>
        <linearGradient id="goldGradientBouquet" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#dfce90" />
          <stop offset="50%" stop-color="#c5a059" />
          <stop offset="100%" stop-color="#ad8542" />
        </linearGradient>
      </defs>

      <!-- Center Jasmine Blossom -->
      <g transform="translate(60, 20)">
        <!-- Petals -->
        <path d="M0 -2C-3 -9 3 -9 0 -2Z" fill="url(#goldGradientBouquet)" opacity="0.9" />
        <path d="M0 2C-3 9 3 9 0 2Z" fill="url(#goldGradientBouquet)" opacity="0.9" />
        <path d="M-2 0C-9 -3 -9 3 -2 0Z" fill="url(#goldGradientBouquet)" opacity="0.9" />
        <path d="M2 0C9 -3 9 3 2 0Z" fill="url(#goldGradientBouquet)" opacity="0.9" />
        <!-- Diagonal Petals -->
        <path d="M-1.5 -1.5C-6 -7 -7 -5 -1.5 -1.5Z" fill="url(#goldGradientBouquet)" opacity="0.75" />
        <path d="M1.5 -1.5C6 -7 7 -5 1.5 -1.5Z" fill="url(#goldGradientBouquet)" opacity="0.75" />
        <path d="M-1.5 1.5C-6 7 -7 5 -1.5 1.5Z" fill="url(#goldGradientBouquet)" opacity="0.75" />
        <path d="M1.5 1.5C6 7 7 5 1.5 1.5Z" fill="url(#goldGradientBouquet)" opacity="0.75" />
        <!-- Center Bud -->
        <circle cx="0" cy="0" r="2.2" fill="#fff" stroke="#c5a059" stroke-width="0.8" />
        <circle cx="0" cy="0" r="1" fill="#c5a059" />
      </g>

      <!-- Left Branch & Leaves -->
      <!-- Main vine -->
      <path d="M52 20C40 18 25 24 8 20" stroke="url(#goldGradientBouquet)" stroke-width="1" stroke-linecap="round" />
      <!-- Left leaves -->
      <path d="M46 19C42 13 36 15 39 20" fill="url(#goldGradientBouquet)" opacity="0.7" />
      <path d="M42 21C38 27 32 25 35 20" fill="url(#goldGradientBouquet)" opacity="0.7" />
      <path d="M30 20C27 14 21 16 24 21" fill="url(#goldGradientBouquet)" opacity="0.65" />
      <path d="M24 21C21 26 15 24 18 20" fill="url(#goldGradientBouquet)" opacity="0.65" />
      <!-- Left berry buds -->
      <circle cx="16" cy="16" r="1.3" fill="url(#goldGradientBouquet)" />
      <circle cx="10" cy="24" r="1.1" fill="url(#goldGradientBouquet)" />

      <!-- Right Branch & Leaves (Mirrored) -->
      <!-- Main vine -->
      <path d="M68 20C80 18 95 24 112 20" stroke="url(#goldGradientBouquet)" stroke-width="1" stroke-linecap="round" />
      <!-- Right leaves -->
      <path d="M74 19C78 13 84 15 81 20" fill="url(#goldGradientBouquet)" opacity="0.7" />
      <path d="M78 21C82 27 88 25 85 20" fill="url(#goldGradientBouquet)" opacity="0.7" />
      <path d="M90 20C93 14 99 16 96 21" fill="url(#goldGradientBouquet)" opacity="0.65" />
      <path d="M96 21C99 26 105 24 102 20" fill="url(#goldGradientBouquet)" opacity="0.65" />
      <!-- Right berry buds -->
      <circle cx="104" cy="16" r="1.3" fill="url(#goldGradientBouquet)" />
      <circle cx="110" cy="24" r="1.1" fill="url(#goldGradientBouquet)" />
    </svg>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  customClass: {
    type: String,
    default: ''
  },
  size: {
    type: String,
    default: 'md' // 'sm', 'md', 'lg'
  }
})

const computedWidth = computed(() => {
  if (props.size === 'sm') return 70
  if (props.size === 'lg') return 140
  return 100
})

const computedHeight = computed(() => {
  if (props.size === 'sm') return 24
  if (props.size === 'lg') return 46
  return 34
})
</script>
