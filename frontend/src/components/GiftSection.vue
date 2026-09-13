<template>
  <section id="gift" class="py-20 px-4 text-center bg-alabaster relative">
    <div class="max-w-md mx-auto relative z-10">
      <div>
        <div v-reveal:fade-down="{ delay: 50 }">
          <FloralBouquet size="sm" customClass="mb-2" />
        </div>
        <span 
          v-reveal:fade-down="{ delay: 80 }"
          class="font-cinzel text-xs uppercase tracking-[0.35em] text-gold-700 font-semibold mb-3 block"
        >
          TANDA KASIH
        </span>
        <h2 
          v-reveal:fade-down="{ delay: 180 }"
          class="font-italiana text-4xl sm:text-5xl text-charcoal-900 font-normal mb-4"
        >
          Wedding Gift
        </h2>
        <p 
          v-reveal:fade-up="{ delay: 280 }"
          class="font-sans text-xs sm:text-sm text-charcoal-600 max-w-sm mx-auto mb-10 leading-relaxed"
        >
          Doa restu Anda merupakan karunia terindah bagi kami. Namun jika memberi adalah ungkapan kasih, kami menerima tanda kasih Anda dengan penuh rasa syukur.
        </p>
      </div>

      <!-- Bank Cards (Clean Pure White with 3D Flip v-reveal) -->
      <div class="space-y-5">
        <!-- Rekening: BNI -->
        <div 
          v-reveal:flip="{ delay: 140 }" 
          class="bg-white border border-[#e8e3d8] rounded-3xl p-6 text-center shadow-sm hover:shadow-xl hover:border-gold-500 transition-all duration-500 relative overflow-hidden group"
        >
          <!-- Corner Botanicals -->
          <BotanicalCorner customClass="absolute top-2.5 right-2.5 transform rotate-90 opacity-40 group-hover:opacity-70 transition-opacity" />
          <BotanicalCorner customClass="absolute bottom-2.5 left-2.5 transform -rotate-90 opacity-40 group-hover:opacity-70 transition-opacity" />
          <div 
            v-reveal:zoom="{ delay: 240 }"
            class="inline-block px-3.5 py-1 rounded-md bg-alabaster border border-[#e8e3d8] text-gold-700 font-cinzel text-xs font-bold tracking-wider mb-3 group-hover:border-gold-400 transition-colors"
          >
            BNI
          </div>
          <p 
            v-reveal:fade-up="{ delay: 320 }"
            class="font-sans text-[11px] text-charcoal-500 uppercase tracking-wider"
          >
            Nomor Rekening
          </p>
          <p 
            v-reveal:fade-up="{ delay: 400 }"
            class="font-cinzel text-2xl font-bold text-charcoal-900 tracking-widest my-1"
          >
            2010529053
          </p>
          <p 
            v-reveal:fade-up="{ delay: 480 }"
            class="font-sans text-xs text-charcoal-600 mb-4"
          >
            a.n ABD ROHIM
          </p>

          <div v-reveal:zoom="{ delay: 540 }">
            <button 
              type="button" 
              class="btn-white-gold text-xs py-2 px-5 hover:shadow-md transition-all active:scale-95"
              @click="copyAccount('2010529053', 'bni')"
            >
              <i :class="copiedId === 'bni' ? 'fa-solid fa-check text-emerald-600' : 'fa-regular fa-copy text-gold-600'" class="mr-1.5"></i>
              {{ copiedId === 'bni' ? 'Berhasil Disalin!' : 'Salin Rekening' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import FloralBouquet from './FloralBouquet.vue'
import BotanicalCorner from './BotanicalCorner.vue'

const copiedId = ref(null)

const copyAccount = async (number, id) => {
  try {
    await navigator.clipboard.writeText(number)
    copiedId.value = id
    setTimeout(() => {
      copiedId.value = null
    }, 2500)
  } catch (err) {
    console.error('Copy failed:', err)
  }
}
</script>
