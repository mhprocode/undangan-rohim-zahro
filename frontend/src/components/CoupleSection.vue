<template>
  <section id="mempelai" class="py-20 px-4 text-center bg-alabaster">
    <div class="max-w-md mx-auto">
      <div class="mb-14">
        <div v-reveal:fade-down="{ delay: 50 }">
          <FloralBouquet size="md" customClass="mb-3" />
        </div>

        <p 
          v-reveal:fade-down="{ delay: 80 }"
          class="font-arabic text-2xl sm:text-3xl text-charcoal-900 mb-3 font-bold"
        >
          بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
        </p>
        <h2 
          v-reveal:fade-down="{ delay: 200 }"
          class="font-cinzel text-xl sm:text-2xl text-charcoal-900 font-semibold tracking-wide mb-3"
        >
          Assalamu’alaikum Wr. Wb.
        </h2>
        <p 
          v-reveal:fade-up="{ delay: 320 }"
          class="font-sans text-xs sm:text-sm text-charcoal-600 leading-relaxed max-w-sm mx-auto"
        >
          Dengan memohon rahmat dan ridho Allah Subhanahu Wa Ta’ala, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri hari bahagia pernikahan kami:
        </p>
        <div v-reveal:draw="{ delay: 420 }">
          <BotanicalDivider customClass="my-4" />
        </div>
      </div>

      <div class="space-y-10">
        <div 
          v-reveal:fade-left="{ delay: 120 }" 
          class="bg-white p-8 rounded-3xl border border-[#e8e4dc] shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-xl transition-all duration-500 flex flex-col items-center group relative overflow-hidden"
        >
          <BotanicalCorner customClass="absolute top-2.5 left-2.5 opacity-40 group-hover:opacity-70 transition-opacity" />
          <BotanicalCorner customClass="absolute bottom-2.5 right-2.5 transform rotate-180 opacity-40 group-hover:opacity-70 transition-opacity" />

          <div 
            v-reveal:zoom="{ delay: 240 }"
            class="relative w-36 h-36 mb-5"
          >
            <FloralWreath />
            <div class="absolute inset-0 rounded-full border border-gold-400 p-1 group-hover:scale-105 transition-transform duration-500"></div>
            <img 
              src="/laki.jpeg" 
              alt="ABD ROHIM" 
              class="w-full h-full object-cover rounded-full shadow-sm"
            />
          </div>
          <h3 
            v-reveal:fade-up="{ delay: 340 }"
            class="font-italiana text-3xl sm:text-4xl text-charcoal-900 font-normal mb-1"
          >
            ABD ROHIM
          </h3>
          <p 
            v-reveal:fade-up="{ delay: 440 }"
            class="font-cinzel text-xs text-gold-700 font-semibold tracking-widest uppercase mb-2"
          >
            Mempelai Pria
          </p>
          <p 
            v-reveal:fade-up="{ delay: 500 }"
            class="font-sans text-xs sm:text-sm text-charcoal-600 leading-relaxed max-w-xs"
          >
            Putra Bapak Madun (Almarhum) &amp; Ibu Siti Hotijah
          </p>
        </div>

        <div class="flex flex-col items-center justify-center">
          <span 
            v-reveal:zoom="{ delay: 200 }"
            class="font-script text-5xl text-gold-600 animate-float-gentle inline-block"
          >
            &
          </span>
          <div v-reveal:draw="{ delay: 300 }" class="w-full">
            <BotanicalDivider customClass="my-2" />
          </div>
        </div>

        <div 
          v-reveal:fade-right="{ delay: 180 }" 
          class="bg-white p-8 rounded-3xl border border-[#e8e4dc] shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-xl transition-all duration-500 flex flex-col items-center group relative overflow-hidden"
        >
          <BotanicalCorner customClass="absolute top-2.5 right-2.5 transform rotate-90 opacity-40 group-hover:opacity-70 transition-opacity" />
          <BotanicalCorner customClass="absolute bottom-2.5 left-2.5 transform -rotate-90 opacity-40 group-hover:opacity-70 transition-opacity" />

          <div 
            v-reveal:zoom="{ delay: 300 }"
            class="relative w-36 h-36 mb-5"
          >
            <FloralWreath />
            <div class="absolute inset-0 rounded-full border border-gold-400 p-1 group-hover:scale-105 transition-transform duration-500"></div>
            <img 
              src="/binik.jpeg" 
              alt="Fatimatus Zahro" 
              class="w-full h-full object-cover rounded-full shadow-sm"
            />
          </div>
          <h3 
            v-reveal:fade-up="{ delay: 400 }"
            class="font-italiana text-3xl sm:text-4xl text-charcoal-900 font-normal mb-1"
          >
            Fatimatus Zahro
          </h3>
          <p 
            v-reveal:fade-up="{ delay: 500 }"
            class="font-cinzel text-xs text-gold-700 font-semibold tracking-widest uppercase mb-2"
          >
            Mempelai Wanita
          </p>
          <p 
            v-reveal:fade-up="{ delay: 560 }"
            class="font-sans text-xs sm:text-sm text-charcoal-600 leading-relaxed max-w-xs"
          >
            Putri Bapak Mistali &amp; Ibu Sumiati
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import BotanicalDivider from './BotanicalDivider.vue'
import BotanicalCorner from './BotanicalCorner.vue'
import FloralBouquet from './FloralBouquet.vue'
import FloralWreath from './FloralWreath.vue'
</script>
