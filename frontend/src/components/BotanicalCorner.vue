<template>
  <svg 
    width="56" 
    height="56" 
    viewBox="0 0 56 56" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    class="text-gold-500 pointer-events-none transition-transform duration-500 select-none"
    :class="customClass"
  >
    <defs>
      <linearGradient id="goldCornerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#dfce90" />
        <stop offset="60%" stop-color="#c5a059" />
        <stop offset="100%" stop-color="#ad8542" />
      </linearGradient>
    </defs>

    <!-- Outer Corner Border -->
    <path d="M3 36V7C3 4.79 4.79 3 7 3H36" stroke="url(#goldCornerGrad)" stroke-width="0.9" opacity="0.7"/>
    <!-- Inner Delicate Accent Border -->
    <path d="M6 30V9C6 7.34 7.34 6 9 6H30" stroke="url(#goldCornerGrad)" stroke-width="0.5" stroke-dasharray="2 2" opacity="0.5"/>

    <!-- Corner Jasmine Flower Bud -->
    <g transform="translate(10, 10)">
      <!-- Central blooming flower -->
      <circle cx="0" cy="0" r="2" fill="#ffffff" stroke="url(#goldCornerGrad)" stroke-width="0.8" />
      <circle cx="0" cy="0" r="0.8" fill="#c5a059" />
      <!-- Petals -->
      <path d="M0 -1.5C-1.5 -4 1.5 -4 0 -1.5Z" fill="url(#goldCornerGrad)" opacity="0.8" />
      <path d="M-1.5 0C-4 -1.5 -4 1.5 -1.5 0Z" fill="url(#goldCornerGrad)" opacity="0.8" />
      <path d="M1.5 0C4 -1.5 4 1.5 1.5 0Z" fill="url(#goldCornerGrad)" opacity="0.8" />
      <path d="M0 1.5C-1.5 4 1.5 4 0 1.5Z" fill="url(#goldCornerGrad)" opacity="0.8" />
    </g>

    <!-- Branch spreading diagonally inward -->
    <path d="M12 12C20 20 28 28 38 38" stroke="url(#goldCornerGrad)" stroke-width="0.8" stroke-linecap="round" opacity="0.7"/>
    
    <!-- Leaves -->
    <path d="M18 18C22 14 27 16 26 21C22 21 19 19 18 18Z" fill="url(#goldCornerGrad)" opacity="0.6"/>
    <path d="M22 22C20 27 23 31 28 28C27 24 24 22 22 22Z" fill="url(#goldCornerGrad)" opacity="0.6"/>
    <path d="M28 28C32 25 36 27 35 31C32 31 29 29 28 28Z" fill="url(#goldCornerGrad)" opacity="0.55"/>
    <path d="M31 31C30 35 33 38 37 36C36 33 33 31 31 31Z" fill="url(#goldCornerGrad)" opacity="0.55"/>

    <!-- Terminal Bud -->
    <circle cx="38" cy="38" r="1.3" fill="url(#goldCornerGrad)" opacity="0.8"/>
  </svg>
</template>

<script setup>
defineProps({
  customClass: {
    type: String,
    default: ''
  }
})
</script>
