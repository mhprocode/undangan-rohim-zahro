<template>
  <footer class="py-20 px-4 pb-28 md:pb-20 text-center bg-alabaster border-t border-[#e8e4dc]">
    <div class="max-w-md mx-auto">
      <p 
        v-reveal:fade-up="{ delay: 100 }"
        class="font-playfair italic text-sm text-charcoal-600 leading-relaxed mb-3"
      >
        "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."
      </p>
      <span 
        v-reveal:zoom="{ delay: 220 }"
        class="font-cinzel text-xs text-gold-700 font-semibold tracking-wider block mb-12"
      >
        — QS. Ar-Rum: 21 —
      </span>

      <div class="mb-10">
        <p 
          v-reveal:fade-up="{ delay: 320 }"
          class="font-sans text-xs text-charcoal-600 leading-relaxed mb-4"
        >
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
        </p>

        <!-- Floral Header Ornament -->
        <div v-reveal:fade-down="{ delay: 380 }">
          <FloralBouquet size="sm" customClass="mb-2" />
        </div>

        <h2 
          v-reveal:fade-down="{ delay: 420 }"
          class="font-cinzel text-xl sm:text-2xl text-charcoal-900 font-semibold mb-3"
        >
          Wassalamu’alaikum Wr. Wb.
        </h2>
        <div v-reveal:zoom="{ delay: 520 }">
          <p class="font-script text-4xl sm:text-5xl text-gold-600 animate-float-gentle inline-block">
            Rohim & Zahro
          </p>
        </div>
        <div v-reveal:draw="{ delay: 580 }">
          <BotanicalDivider customClass="my-4" />
        </div>
      </div>

      <div 
        v-reveal:fade-up="{ delay: 620 }"
        class="pt-8 border-t border-dashed border-[#dcd6ca] text-[11px] text-charcoal-500 font-cinzel"
      >
        <p class="tracking-wider">THE WEDDING OF ROHIM & ZAHRO</p>
        <p class="text-gold-700 mt-1 font-semibold">18 OKTOBER 2026</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import FloralBouquet from './FloralBouquet.vue'
import BotanicalDivider from './BotanicalDivider.vue'
</script>


