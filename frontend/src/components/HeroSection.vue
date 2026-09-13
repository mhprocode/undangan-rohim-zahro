<template>
  <section id="home" class="relative min-h-screen flex flex-col items-center justify-center text-center px-4 py-16 overflow-hidden bg-white">
    <!-- Subtle Background Texture / Photo -->
    <div class="absolute inset-0 z-0">
      <img src="/galeri/10.jpeg" alt="Background" class="w-full h-full object-cover opacity-10 filter blur-[1px]" />
      <div class="absolute inset-0 bg-gradient-to-b from-white via-alabaster/90 to-white"></div>
    </div>

    <!-- Frame Border Decor -->
    <div class="absolute inset-4 sm:inset-8 border border-[#e8e4dc]/70 pointer-events-none"></div>

    <div class="relative z-10 flex flex-col items-center max-w-md w-full">
      <!-- Floral Bouquet Accent -->
      <div v-reveal:fade-down="{ delay: 50 }">
        <FloralBouquet size="sm" customClass="mb-2" />
      </div>

      <!-- Section Tagline -->
      <span 
        v-reveal:fade-down="{ delay: 100 }"
        class="font-cinzel text-xs uppercase tracking-[0.4em] text-gold-700 font-semibold mb-6"
      >
        THE WEDDING OF
      </span>
      
      <!-- Couple Circular Frame with delicate white & gold accents + Floral Wreath -->
      <div 
        v-reveal:zoom="{ delay: 250 }"
        class="relative w-44 h-44 mb-8 animate-float-gentle"
      >
        <FloralWreath />
        <div class="absolute inset-0 rounded-full border border-dashed border-gold-500/60 animate-spin-slow"></div>
        <img 
          src="/galeri/11.jpeg" 
          alt="Rohim & Zahro" 
          class="w-full h-full object-cover rounded-full p-2 shadow-lg"
        />
      </div>

      <!-- Names (Groom First: Rohim & Zahro) -->
      <h1 
        v-reveal:fade-up="{ delay: 400 }"
        class="font-italiana text-5xl sm:text-6xl text-charcoal-900 font-normal leading-tight tracking-wide mb-2"
      >
        <span>Rohim</span>
        <span class="font-script text-4xl sm:text-5xl text-gold-600 mx-2 block sm:inline">&</span>
        <span>Zahro</span>
      </h1>

      <!-- Date Badge -->
      <div 
        v-reveal:zoom="{ delay: 550 }"
        class="inline-flex items-center gap-2 mt-4 px-6 py-2.5 rounded-full bg-white border border-[#e5dfd3] shadow-sm text-charcoal-700 font-cinzel text-xs sm:text-sm font-semibold tracking-wider hover:border-gold-400 transition-colors"
      >
        <i class="fa-regular fa-calendar-days text-gold-600"></i>
        <span>Minggu, 18 Oktober 2026</span>
      </div>

      <!-- Scroll Hint -->
      <a 
        v-reveal:fade-up="{ delay: 700 }"
        href="#mempelai" 
        class="mt-12 text-charcoal-500 hover:text-gold-600 transition-colors" 
        aria-label="Scroll ke Mempelai"
      >
        <div class="w-7 h-11 rounded-full border border-[#d5cfc4] flex items-start justify-center p-1 mx-auto">
          <div class="w-1.5 h-2.5 bg-gold-500 rounded-full animate-bounce"></div>
        </div>
      </a>
    </div>
  </section>
</template>

<script setup>
import FloralBouquet from './FloralBouquet.vue'
import FloralWreath from './FloralWreath.vue'
</script>
