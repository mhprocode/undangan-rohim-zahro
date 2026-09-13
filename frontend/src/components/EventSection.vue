<template>
  <section id="acara" class="py-20 px-4 text-center bg-white relative overflow-hidden">
    <div class="max-w-md mx-auto relative z-10">
      <div>
        <div v-reveal:fade-down="{ delay: 50 }">
          <FloralBouquet size="sm" customClass="mb-2" />
        </div>
        <span 
          v-reveal:fade-down="{ delay: 80 }"
          class="font-cinzel text-xs uppercase tracking-[0.35em] text-gold-700 font-semibold mb-3 block"
        >
          SAVE THE DATE
        </span>
        <h2 
          v-reveal:fade-down="{ delay: 180 }"
          class="font-italiana text-4xl sm:text-5xl text-charcoal-900 font-normal mb-4"
        >
          Waktu & Acara
        </h2>
        <p 
          v-reveal:fade-up="{ delay: 280 }"
          class="font-sans text-xs sm:text-sm text-charcoal-600 max-w-sm mx-auto mb-6 leading-relaxed"
        >
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
        </p>
        <div v-reveal:draw="{ delay: 380 }">
          <BotanicalDivider customClass="mb-8" />
        </div>
      </div>

      <!-- Countdown Grid with Cascading Staggered v-reveal -->
      <div v-if="!isFinished" class="grid grid-cols-4 gap-2.5 sm:gap-3 mb-12">
        <div 
          v-reveal:zoom="{ delay: 100 }"
          class="bg-alabaster border border-[#e8e3d8] rounded-2xl py-4 px-1 shadow-sm hover:-translate-y-1 hover:border-gold-400 transition-all duration-300"
        >
          <span class="font-italiana text-3xl font-semibold text-charcoal-900 block">{{ formatNum(days) }}</span>
          <span class="font-cinzel text-[10px] text-gold-700 uppercase tracking-wider">Hari</span>
        </div>
        <div 
          v-reveal:zoom="{ delay: 180 }"
          class="bg-alabaster border border-[#e8e3d8] rounded-2xl py-4 px-1 shadow-sm hover:-translate-y-1 hover:border-gold-400 transition-all duration-300"
        >
          <span class="font-italiana text-3xl font-semibold text-charcoal-900 block">{{ formatNum(hours) }}</span>
          <span class="font-cinzel text-[10px] text-gold-700 uppercase tracking-wider">Jam</span>
        </div>
        <div 
          v-reveal:zoom="{ delay: 260 }"
          class="bg-alabaster border border-[#e8e3d8] rounded-2xl py-4 px-1 shadow-sm hover:-translate-y-1 hover:border-gold-400 transition-all duration-300"
        >
          <span class="font-italiana text-3xl font-semibold text-charcoal-900 block">{{ formatNum(minutes) }}</span>
          <span class="font-cinzel text-[10px] text-gold-700 uppercase tracking-wider">Menit</span>
        </div>
        <div 
          v-reveal:zoom="{ delay: 340 }"
          class="bg-alabaster border border-[#e8e3d8] rounded-2xl py-4 px-1 shadow-sm hover:-translate-y-1 hover:border-gold-400 transition-all duration-300"
        >
          <span class="font-italiana text-3xl font-semibold text-charcoal-900 block">{{ formatNum(seconds) }}</span>
          <span class="font-cinzel text-[10px] text-gold-700 uppercase tracking-wider">Detik</span>
        </div>
      </div>
      <div v-else v-reveal:fade-up class="font-cinzel text-xl text-gold-700 mb-8 font-semibold">
        Alhamdulillah, Acara Telah Berlangsung
      </div>

      <!-- Event Details Card with 3D Flip v-reveal -->
      <div 
        v-reveal:flip="{ delay: 150 }" 
        class="bg-alabaster border border-[#e8e3d8] rounded-3xl p-8 mb-8 text-center space-y-5 shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden"
      >
        <!-- Corner Floral Ornaments -->
        <BotanicalCorner customClass="absolute top-2.5 left-2.5 opacity-40" />
        <BotanicalCorner customClass="absolute bottom-2.5 right-2.5 transform rotate-180 opacity-40" />

        <div 
          v-reveal:zoom="{ delay: 250 }"
          class="w-14 h-14 mx-auto rounded-full bg-white border border-[#e2dcce] flex items-center justify-center text-gold-600 text-2xl shadow-sm animate-float-gentle"
        >
          <i class="fa-solid fa-champagne-glasses"></i>
        </div>

        <div>
          <h3 
            v-reveal:fade-up="{ delay: 320 }"
            class="font-italiana text-3xl text-charcoal-900 font-normal mb-2"
          >
            Resepsi & Tasyakuran
          </h3>
          <p 
            v-reveal:fade-up="{ delay: 400 }"
            class="font-cinzel text-gold-700 font-bold text-lg tracking-wide"
          >
            Minggu, 18 Oktober 2026
          </p>
          <div 
            v-reveal:zoom="{ delay: 480 }"
            class="inline-flex items-center gap-2 mt-3 px-4 py-1.5 rounded-full bg-white border border-[#e2dcce] text-xs text-charcoal-700 font-sans shadow-sm"
          >
            <i class="fa-regular fa-clock text-gold-600"></i>
            <span>Waktu: Bebas / Fleksibel</span>
          </div>
        </div>

        <div v-reveal:draw="{ delay: 520 }">
          <BotanicalDivider customClass="my-3" />
        </div>

        <p 
          v-reveal:fade-up="{ delay: 580 }"
          class="font-sans text-xs text-charcoal-600 leading-relaxed"
        >
          Bertempat di kediaman mempelai, kami menantikan kehadiran dan kehangatan doa restu dari Bapak/Ibu/Saudara/i sekalian.
        </p>
      </div>

      <!-- Google Calendar Action with v-reveal -->
      <div v-reveal:fade-up="{ delay: 200 }">
        <a 
          :href="calendarUrl" 
          target="_blank" 
          rel="noopener noreferrer" 
          class="btn-white-gold text-xs py-3 px-6 hover:shadow-lg transition-all"
        >
          <i class="fa-regular fa-calendar-plus mr-1.5 text-gold-600"></i>
          Ingatkan di Google Calendar
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useCountdown } from '../composables/useCountdown'
import BotanicalDivider from './BotanicalDivider.vue'
import BotanicalCorner from './BotanicalCorner.vue'
import FloralBouquet from './FloralBouquet.vue'

const { days, hours, minutes, seconds, isFinished } = useCountdown('2026-10-18T08:00:00')

const formatNum = (num) => {
  return String(num).padStart(2, '0')
}

const calendarUrl = computed(() => {
  const title = encodeURIComponent('Pernikahan Rohim & Zahro')
  const details = encodeURIComponent('Pernikahan ABD ROHIM & Fatimatus Zahro - Minggu, 18 Oktober 2026')
  const location = encodeURIComponent('Probolinggo, Jawa Timur')
  const dates = '20261018T010000Z/20261018T130000Z'
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`
})
</script>
