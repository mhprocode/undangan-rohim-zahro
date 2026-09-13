<template>
  <section id="gallery" class="py-20 px-4 text-center bg-white">
    <div class="max-w-md mx-auto">
      <div>
        <div v-reveal:fade-down="{ delay: 50 }">
          <FloralBouquet size="sm" customClass="mb-2" />
        </div>
        <span 
          v-reveal:fade-down="{ delay: 80 }"
          class="font-cinzel text-xs uppercase tracking-[0.35em] text-gold-700 font-semibold mb-3 block"
        >
          MEMORI INDAH
        </span>
        <h2 
          v-reveal:fade-down="{ delay: 180 }"
          class="font-italiana text-4xl sm:text-5xl text-charcoal-900 font-normal mb-4"
        >
          Galeri Foto
        </h2>
        <p 
          v-reveal:fade-up="{ delay: 280 }"
          class="font-sans text-xs sm:text-sm text-charcoal-600 max-w-sm mx-auto mb-6 leading-relaxed"
        >
          Setiap momen berharga yang kami rajut bersama menuju gerbang pernikahan yang suci.
        </p>
        <div v-reveal:draw="{ delay: 350 }">
          <BotanicalDivider customClass="mb-10" />
        </div>
      </div>

      <!-- Photos Grid with staggered v-reveal:zoom -->
      <div class="grid grid-cols-2 gap-3 sm:gap-4">
        <div 
          v-for="(photo, index) in photos" 
          :key="index"
          v-reveal:zoom="{ delay: (index % 2) * 120 + Math.floor(index / 2) * 90 }"
          class="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-sm border border-[#e8e3d8] cursor-pointer group bg-alabaster hover:shadow-xl hover:border-gold-400 transition-all duration-500"
          @click="openLightbox(photo)"
        >
          <img 
            :src="photo.src" 
            :alt="photo.caption" 
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
            loading="lazy" 
          />
          <div class="absolute inset-0 bg-white/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-charcoal-900 text-xl backdrop-blur-[2px]">
            <i class="fa-solid fa-magnifying-glass-plus text-gold-700 transform scale-90 group-hover:scale-110 transition-transform duration-300"></i>
          </div>
        </div>
      </div>

      <!-- Lightbox Modal -->
      <div 
        v-if="selectedPhoto" 
        class="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
        @click.self="closeLightbox"
      >
        <button 
          class="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/40 transition-colors"
          @click="closeLightbox" 
          aria-label="Tutup foto"
        >
          <i class="fa-solid fa-xmark text-lg"></i>
        </button>
        <div class="max-w-md w-full text-center">
          <img 
            :src="selectedPhoto.src" 
            :alt="selectedPhoto.caption" 
            class="max-h-[75vh] w-auto mx-auto rounded-2xl shadow-2xl object-contain border border-white/30" 
          />
          <p class="font-italiana text-white text-2xl mt-4 tracking-wide">{{ selectedPhoto.caption }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import FloralBouquet from './FloralBouquet.vue'
import BotanicalDivider from './BotanicalDivider.vue'

const photos = [
  { src: '/galeri/3.jpeg', caption: 'Rohim & Zahro' },
  { src: '/galeri/4.jpeg', caption: 'Momen Bahagia' },
  { src: '/galeri/5.jpeg', caption: 'Kebersamaan' },
  { src: '/galeri/6.jpeg', caption: 'Senyuman Indah' },
  { src: '/galeri/7.jpeg', caption: 'Janji Suci' },
  { src: '/galeri/8.jpeg', caption: 'Doa Bersama' }
]

const selectedPhoto = ref(null)

const openLightbox = (photo) => {
  selectedPhoto.value = photo
}

const closeLightbox = () => {
  selectedPhoto.value = null
}
</script>
