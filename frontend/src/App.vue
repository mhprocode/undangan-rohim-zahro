<template>
  <!-- Dedicated Admin & Couple Portal (/admin) -->
  <AdminPage v-if="isAdminRoute" />

  <!-- Public Wedding Invitation -->
  <div v-else class="min-h-screen relative w-full bg-[#faf9f6]">
    <!-- Cover / Opening Page -->
    <CoverPage @open="handleOpenInvitation" />

    <!-- Main Invitation Structure -->
    <div 
      class="flex flex-col md:flex-row min-h-screen w-full transition-opacity duration-1000 ease-out"
      :class="isOpened ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'"
    >
      <!-- Left Desktop Sticky Side (White Luxury Aesthetic) -->
      <aside class="hidden md:flex sticky top-0 h-screen w-7/12 items-center justify-center bg-[#f5f3ee] overflow-hidden relative" aria-label="Informasi Mempelai">
        <img src="/galeri/depan.jpeg" alt="Rohim & Zahro" class="absolute inset-0 w-full h-full object-cover opacity-15 filter blur-[1px] scale-105" />
        <div class="absolute inset-0 bg-gradient-to-r from-white/70 via-transparent to-white/40"></div>

        <!-- Frame border -->
        <div class="absolute inset-10 border border-[#e2dcd2] pointer-events-none"></div>
        <div class="absolute inset-12 border border-[#c5a059]/30 pointer-events-none"></div>

        <!-- Decorative Card on Desktop -->
        <div 
          v-reveal:zoom="{ delay: 200 }"
          class="relative z-10 text-center p-14 max-w-lg bg-white/95 backdrop-blur-xl border border-[#e5dfd3] rounded-3xl shadow-[0_15px_40px_rgba(0,0,0,0.04)] overflow-hidden"
        >
          <BotanicalCorner customClass="absolute top-2.5 left-2.5" />
          <BotanicalCorner customClass="absolute top-2.5 right-2.5 transform rotate-90" />
          <BotanicalCorner customClass="absolute bottom-2.5 left-2.5 transform -rotate-90" />
          <BotanicalCorner customClass="absolute bottom-2.5 right-2.5 transform rotate-180" />

          <div v-reveal:fade-down="{ delay: 280 }">
            <FloralBouquet size="sm" customClass="mb-3" />
          </div>

          <p 
            v-reveal:fade-down="{ delay: 350 }"
            class="font-cinzel text-xs uppercase tracking-[0.4em] text-gold-700 font-semibold mb-5"
          >
            THE WEDDING OF
          </p>
          <h2 
            v-reveal:zoom="{ delay: 500 }"
            class="font-italiana text-5xl sm:text-6xl text-charcoal-900 font-normal leading-tight tracking-wide mb-2"
          >
            <span>Rohim</span>
            <span class="font-script text-4xl text-gold-600 mx-2 block">&</span>
            <span>Zahro</span>
          </h2>
          <p 
            v-reveal:fade-up="{ delay: 650 }"
            class="font-cinzel text-xs uppercase tracking-[0.25em] text-gold-700 font-medium mt-5"
          >
            18 OKTOBER 2026
          </p>
        </div>
      </aside>

      <!-- Right Scrollable Content -->
      <main class="w-full md:w-5/12 min-h-screen bg-white md:shadow-[-15px_0_35px_-5px_rgba(0,0,0,0.06)] border-l border-[#ece8df]">
        <HeroSection />
        <CoupleSection />
        <EventSection />
        <LocationSection />
        <GallerySection />
        <GiftSection />
        <WishesSection />
        <FooterSection />
      </main>
    </div>

    <!-- Soft Jasmine Falling Petals Animation & Toggle -->
    <FallingPetals v-if="isOpened" />

    <!-- Floating Audio Equalizer Mini Player -->
    <MusicButton v-if="isOpened" />

    <!-- Mobile Bottom Navigation -->
    <MobileNav v-if="isOpened" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import CoverPage from './components/CoverPage.vue'
import HeroSection from './components/HeroSection.vue'
import CoupleSection from './components/CoupleSection.vue'
import EventSection from './components/EventSection.vue'
import LocationSection from './components/LocationSection.vue'
import GallerySection from './components/GallerySection.vue'
import GiftSection from './components/GiftSection.vue'
import WishesSection from './components/WishesSection.vue'
import FooterSection from './components/FooterSection.vue'
import MusicButton from './components/MusicButton.vue'
import MobileNav from './components/MobileNav.vue'
import FallingPetals from './components/FallingPetals.vue'
import BotanicalCorner from './components/BotanicalCorner.vue'
import FloralBouquet from './components/FloralBouquet.vue'
import AdminPage from './components/AdminPage.vue'
import { useMusic } from './composables/useMusic'

const isOpened = ref(false)
const isAdminRoute = ref(false)
const { initAudio, playMusic } = useMusic()

onMounted(() => {
  if (typeof window !== 'undefined') {
    const path = window.location.pathname.toLowerCase().replace(/\/+$/, '')
    if (path === '/admin') {
      isAdminRoute.value = true
      return
    }
  }

  document.body.classList.add('no-scroll')
  initAudio('/musik.mp3')
})

const handleOpenInvitation = () => {
  isOpened.value = true
  document.body.classList.remove('no-scroll')
  playMusic()
}
</script>

