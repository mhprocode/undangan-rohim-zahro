<template>
  <div 
    v-if="isOpen" 
    class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
    @click.self="closeModal"
  >
    <div class="relative w-full max-w-lg bg-white rounded-3xl border border-[#e5dfd3] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
      <!-- Close Button -->
      <button 
        type="button" 
        class="absolute top-5 right-5 w-9 h-9 rounded-full bg-alabaster border border-[#e0d9cb] text-charcoal-600 hover:text-charcoal-900 flex items-center justify-center transition-colors cursor-pointer"
        @click="closeModal"
        aria-label="Tutup"
      >
        <i class="fa-solid fa-xmark text-sm"></i>
      </button>

      <!-- Modal Header -->
      <div class="text-center mb-6">
        <div class="w-12 h-12 mx-auto mb-3 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center text-xl">
          <i class="fa-brands fa-whatsapp"></i>
        </div>
        <h3 class="font-italiana text-3xl text-charcoal-900 font-normal">
          Bagi Undangan via WhatsApp
        </h3>
        <p class="font-sans text-xs text-charcoal-500 mt-1">
          Kirim tautan undangan personal yang sopan dan siap dikirim ke tamu Anda.
        </p>
      </div>

      <!-- Input Form -->
      <div class="space-y-4 mb-6">
        <div>
          <label class="block font-cinzel text-xs font-semibold text-charcoal-800 mb-1">
            Nama Tamu
          </label>
          <input 
            v-model="guestInput"
            type="text" 
            class="w-full px-4 py-2.5 rounded-xl border border-[#dcd6ca] text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 bg-alabaster transition-all"
            placeholder="Contoh: Urip A15 atau Budi Santoso"
          />
        </div>

        <div>
          <label class="block font-cinzel text-xs font-semibold text-charcoal-800 mb-1">
            Nomor WhatsApp Tujuan (Opsional)
          </label>
          <input 
            v-model="phoneInput"
            type="tel" 
            class="w-full px-4 py-2.5 rounded-xl border border-[#dcd6ca] text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 bg-alabaster transition-all"
            placeholder="Contoh: 08123456789 atau kosongkan untuk pilih kontak"
          />
          <span class="text-[10px] text-charcoal-400 mt-0.5 block">
            *Jika dikosongkan, Anda bisa memilih kontak langsung saat WhatsApp terbuka.
          </span>
        </div>
      </div>

      <!-- Message Preview Box -->
      <div class="mb-6">
        <div class="flex items-center justify-between mb-1.5">
          <span class="font-cinzel text-xs font-semibold text-charcoal-700">Preview Pesan WhatsApp:</span>
          <span class="text-[10px] text-emerald-700 font-medium">Format Islami Santun</span>
        </div>
        <div class="p-4 rounded-2xl bg-[#f8f9fa] border border-[#e2dcd2] text-xs font-sans text-charcoal-800 whitespace-pre-line leading-relaxed max-h-48 overflow-y-auto select-all">
          {{ formattedMessage }}
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="space-y-2.5">
        <!-- Send via WhatsApp -->
        <a 
          :href="whatsappUrl" 
          target="_blank" 
          rel="noopener noreferrer"
          class="w-full py-3 px-5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-cinzel text-xs font-semibold tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
        >
          <i class="fa-brands fa-whatsapp text-base"></i>
          Kirim via WhatsApp
        </a>

        <!-- Copy Message -->
        <button 
          type="button" 
          class="w-full py-2.5 px-5 rounded-full bg-white border border-[#d5cfc4] hover:border-gold-500 text-charcoal-700 font-cinzel text-xs font-semibold tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
          @click="copyMessage"
        >
          <i :class="isCopied ? 'fa-solid fa-check text-emerald-600' : 'fa-regular fa-copy text-gold-600'"></i>
          {{ isCopied ? 'Pesan Berhasil Disalin!' : 'Salin Pesan Lengkap' }}
        </button>

        <!-- Copy Link Only -->
        <button 
          type="button" 
          class="w-full py-2 px-5 rounded-full text-[11px] text-charcoal-500 hover:text-gold-700 font-sans transition-colors cursor-pointer"
          @click="copyLinkOnly"
        >
          <i class="fa-solid fa-link mr-1"></i>
          {{ isLinkCopied ? 'Link Disalin!' : 'Salin Tautan Saja' }} ({{ generatedLink }})
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const guestInput = ref('')
const phoneInput = ref('')
const isCopied = ref(false)
const isLinkCopied = ref(false)

const closeModal = () => {
  emit('close')
}

// Generate path parameter e.g. "urip+a15" or "budi+santoso"
const formattedGuestPath = computed(() => {
  const trimmed = guestInput.value.trim()
  if (!trimmed) return ''
  return trimmed.replace(/\s+/g, '+')
})

// Guest display name in message
const displayGuestName = computed(() => {
  return guestInput.value.trim() || 'Bapak/Ibu/Saudara/i'
})

// Base domain/URL of current site
const baseUrl = computed(() => {
  if (typeof window !== 'undefined') {
    return window.location.origin
  }
  return 'https://rohim-zahro.kenangan.web.id'
})

// Generated link
const generatedLink = computed(() => {
  if (formattedGuestPath.value) {
    return `${baseUrl.value}/${formattedGuestPath.value}`
  }
  return baseUrl.value
})

// Polite islamic invitation message
const formattedMessage = computed(() => {
  return `Assalamu’alaikum Warahmatullahi Wabarakatuh.

Yth. ${displayGuestName.value},

Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk berkenan hadir dan memberikan doa restu pada hari bahagia pernikahan kami:

*ABD ROHIM & Fatimatus Zahro*

🗓️ *Hari/Tanggal:* Minggu, 18 Oktober 2026
⏰ *Waktu:* Bebas / Fleksibel
📍 *Lokasi:* Kraksaan, Probolinggo, Jawa Timur

Untuk informasi lengkap mengenai detail acara & denah lokasi, silakan buka tautan undangan digital berikut:
👉 ${generatedLink.value}

Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.

Wassalamu’alaikum Warahmatullahi Wabarakatuh.

Hormat kami yang berbahagia,
*Rohim & Zahro*`
})

// WhatsApp Direct URL
const whatsappUrl = computed(() => {
  let phone = phoneInput.value.trim().replace(/\D/g, '')
  if (phone.startsWith('0')) {
    phone = '62' + phone.substring(1)
  }
  const encodedText = encodeURIComponent(formattedMessage.value)
  if (phone) {
    return `https://api.whatsapp.com/send?phone=${phone}&text=${encodedText}`
  }
  return `https://api.whatsapp.com/send?text=${encodedText}`
})

const copyMessage = async () => {
  try {
    await navigator.clipboard.writeText(formattedMessage.value)
    isCopied.value = true
    setTimeout(() => {
      isCopied.value = false
    }, 2500)
  } catch (err) {
    console.error('Copy message failed:', err)
  }
}

const copyLinkOnly = async () => {
  try {
    await navigator.clipboard.writeText(generatedLink.value)
    isLinkCopied.value = true
    setTimeout(() => {
      isLinkCopied.value = false
    }, 2500)
  } catch (err) {
    console.error('Copy link failed:', err)
  }
}
</script>
