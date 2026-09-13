<template>
  <div class="flex items-center justify-center my-6 select-none pointer-events-none" :class="customClass">
    <svg 
      width="200" 
      height="26" 
      viewBox="0 0 200 26" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      class="text-gold-500"
    >
      <defs>
        <linearGradient id="goldDivGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#dfce90" />
          <stop offset="50%" stop-color="#c5a059" />
          <stop offset="100%" stop-color="#ad8542" />
        </linearGradient>
      </defs>

      <!-- Left line dashed -->
      <line x1="10" y1="13" x2="68" y2="13" stroke="url(#goldDivGrad)" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.6" />
      <circle cx="10" cy="13" r="1.5" fill="url(#goldDivGrad)" opacity="0.6" />

      <!-- Left Leaves -->
      <path d="M70 13C74 9 79 10 82 13C79 16 74 16 70 13Z" fill="url(#goldDivGrad)" opacity="0.75"/>
      <path d="M76 8C80 5 85 7 86 10" stroke="url(#goldDivGrad)" stroke-width="0.8" stroke-linecap="round"/>
      <path d="M76 18C80 21 85 19 86 16" stroke="url(#goldDivGrad)" stroke-width="0.8" stroke-linecap="round"/>
      <circle cx="88" cy="7" r="1.1" fill="url(#goldDivGrad)" />
      <circle cx="88" cy="19" r="1.1" fill="url(#goldDivGrad)" />

      <!-- Central Flower & Diamond Ornament -->
      <g transform="translate(100, 13)">
        <!-- Outer delicate ring -->
        <circle cx="0" cy="0" r="7.5" stroke="url(#goldDivGrad)" stroke-width="0.6" stroke-dasharray="1.5 1.5" opacity="0.7"/>
        <!-- 4 Petals -->
        <path d="M0 -2.5C-2 -5.5 2 -5.5 0 -2.5Z" fill="url(#goldDivGrad)" opacity="0.9" />
        <path d="M0 2.5C-2 5.5 2 5.5 0 2.5Z" fill="url(#goldDivGrad)" opacity="0.9" />
        <path d="M-2.5 0C-5.5 -2 -5.5 2 -2.5 0Z" fill="url(#goldDivGrad)" opacity="0.9" />
        <path d="M2.5 0C5.5 -2 5.5 2 2.5 0Z" fill="url(#goldDivGrad)" opacity="0.9" />
        <!-- Center Bud -->
        <circle cx="0" cy="0" r="3" fill="#ffffff" stroke="url(#goldDivGrad)" stroke-width="0.9"/>
        <circle cx="0" cy="0" r="1.3" fill="url(#goldDivGrad)"/>
      </g>

      <!-- Right Leaves (Mirrored) -->
      <path d="M130 13C126 9 121 10 118 13C121 16 126 16 130 13Z" fill="url(#goldDivGrad)" opacity="0.75"/>
      <path d="M124 8C120 5 115 7 114 10" stroke="url(#goldDivGrad)" stroke-width="0.8" stroke-linecap="round"/>
      <path d="M124 18C120 21 115 19 114 16" stroke="url(#goldDivGrad)" stroke-width="0.8" stroke-linecap="round"/>
      <circle cx="112" cy="7" r="1.1" fill="url(#goldDivGrad)" />
      <circle cx="112" cy="19" r="1.1" fill="url(#goldDivGrad)" />

      <!-- Right line dashed -->
      <line x1="132" y1="13" x2="190" y2="13" stroke="url(#goldDivGrad)" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.6" />
      <circle cx="190" cy="13" r="1.5" fill="url(#goldDivGrad)" opacity="0.6" />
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
