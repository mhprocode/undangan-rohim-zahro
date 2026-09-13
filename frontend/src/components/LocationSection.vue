<template>
  <section id="lokasi" class="py-20 px-4 text-center bg-alabaster">
    <div class="max-w-md mx-auto">
      <div>
        <div v-reveal:fade-down="{ delay: 50 }">
          <FloralBouquet size="sm" customClass="mb-2" />
        </div>
        <span 
          v-reveal:fade-down="{ delay: 80 }"
          class="font-cinzel text-xs uppercase tracking-[0.35em] text-gold-700 font-semibold mb-3 block"
        >
          DENAH LOKASI
        </span>
        <h2 
          v-reveal:fade-down="{ delay: 180 }"
          class="font-italiana text-4xl sm:text-5xl text-charcoal-900 font-normal mb-4"
        >
          Lokasi Acara
        </h2>
        <p 
          v-reveal:fade-up="{ delay: 280 }"
          class="font-sans text-xs sm:text-sm text-charcoal-600 max-w-sm mx-auto mb-10 leading-relaxed"
        >
          Silakan ikuti petunjuk peta digital di bawah ini untuk menuju ke tempat acara pernikahan kami.
        </p>
      </div>

      <!-- Map Card with 3D Flip v-reveal -->
      <div 
        v-reveal:flip="{ delay: 120 }" 
        class="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#e8e3d8] hover:shadow-lg transition-all duration-500 relative"
      >
        <BotanicalCorner customClass="absolute top-2.5 right-2.5 transform rotate-90 opacity-40 z-10" />
        <BotanicalCorner customClass="absolute bottom-2.5 left-2.5 transform -rotate-90 opacity-40 z-10" />
        <div class="relative w-full h-72 sm:h-80 bg-gray-100">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.032818782851!2d113.4492985!3d-7.7863451999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd70128f9593109%3A0xce81cdc65361a0c2!2sMusholla!5e0!3m2!1sid!2sid!4v1789229114892!5m2!1sid!2sid" 
            class="w-full h-full border-0" 
            allowfullscreen="" 
            loading="lazy" 
            referrerpolicy="strict-origin-when-cross-origin"
            title="Peta Lokasi Pernikahan Rohim & Zahro"
          ></iframe>
        </div>

        <div class="p-6 text-center">
          <div 
            v-reveal:zoom="{ delay: 240 }"
            class="w-10 h-10 mx-auto mb-3 rounded-full bg-alabaster text-gold-600 flex items-center justify-center text-lg border border-[#e8e3d8] animate-float-gentle shadow-sm"
          >
            <i class="fa-solid fa-location-dot"></i>
          </div>
          <h3 
            v-reveal:fade-up="{ delay: 320 }"
            class="font-italiana text-2xl text-charcoal-900 font-normal mb-1"
          >
            Lokasi Acara
          </h3>
          <p 
            v-reveal:fade-up="{ delay: 400 }"
            class="font-sans text-xs text-charcoal-600 mb-6 leading-relaxed"
          >
            Musholla & Kediaman Mempelai
          </p>

          <div v-reveal:fade-up="{ delay: 480 }">
            <a 
              href="https://www.google.com/maps/search/?api=1&query=-7.786345,113.449298" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="btn-white-gold text-xs py-2.5 px-6 hover:shadow-lg transition-all"
            >
              <i class="fa-solid fa-diamond-turn-right mr-1.5 text-gold-600"></i>
              Buka Petunjuk Arah
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import FloralBouquet from './FloralBouquet.vue'
import BotanicalCorner from './BotanicalCorner.vue'
</script>
