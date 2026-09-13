<template>
  <section id="ucapan" class="py-20 px-4 text-center bg-white">
    <div class="max-w-md mx-auto">
      <div>
        <div v-reveal:fade-down="{ delay: 50 }">
          <FloralBouquet size="sm" customClass="mb-2" />
        </div>
        <span 
          v-reveal:fade-down="{ delay: 80 }"
          class="font-cinzel text-xs uppercase tracking-[0.35em] text-gold-700 font-semibold mb-3 block"
        >
          DOA RESTU
        </span>
        <h2 
          v-reveal:fade-down="{ delay: 180 }"
          class="font-italiana text-4xl sm:text-5xl text-charcoal-900 font-normal mb-4"
        >
          Ucapan & Doa
        </h2>
        <p 
          v-reveal:fade-up="{ delay: 280 }"
          class="font-sans text-xs sm:text-sm text-charcoal-600 max-w-sm mx-auto mb-6 leading-relaxed"
        >
          Tuliskan untaian doa dan ucapan terbaik Anda untuk mengiringi langkah pernikahan kami.
        </p>
        <div v-reveal:draw="{ delay: 380 }">
          <BotanicalDivider customClass="mb-8" />
        </div>
      </div>

      <!-- Stats Grid (White Cards with Cascading Staggered v-reveal) -->
      <div class="grid grid-cols-4 gap-2 mb-10">
        <div 
          v-reveal:zoom="{ delay: 100 }"
          class="bg-alabaster p-3 rounded-2xl border border-[#e8e3d8] shadow-sm text-center hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
        >
          <span class="font-italiana text-2xl font-bold text-charcoal-900 block">{{ stats.total }}</span>
          <span class="font-cinzel text-[9px] text-charcoal-500 uppercase tracking-wider">Total</span>
        </div>
        <div 
          v-reveal:zoom="{ delay: 180 }"
          class="bg-alabaster p-3 rounded-2xl border border-emerald-200 shadow-sm text-center hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
        >
          <span class="font-italiana text-2xl font-bold text-emerald-700 block">{{ stats.attendance.hadir }}</span>
          <span class="font-cinzel text-[9px] text-emerald-700 uppercase tracking-wider">Hadir</span>
        </div>
        <div 
          v-reveal:zoom="{ delay: 260 }"
          class="bg-alabaster p-3 rounded-2xl border border-amber-200 shadow-sm text-center hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
        >
          <span class="font-italiana text-2xl font-bold text-amber-700 block">{{ stats.attendance.masih_ragu }}</span>
          <span class="font-cinzel text-[9px] text-amber-700 uppercase tracking-wider">Ragu</span>
        </div>
        <div 
          v-reveal:zoom="{ delay: 340 }"
          class="bg-alabaster p-3 rounded-2xl border border-rose-200 shadow-sm text-center hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
        >
          <span class="font-italiana text-2xl font-bold text-rose-700 block">{{ stats.attendance.tidak_hadir }}</span>
          <span class="font-cinzel text-[9px] text-rose-700 uppercase tracking-wider">Absen</span>
        </div>
      </div>

      <!-- Wish Form (Crisp White Card with 3D Flip v-reveal) -->
      <div 
        v-reveal:flip="{ delay: 150 }" 
        class="bg-alabaster p-6 sm:p-8 rounded-3xl border border-[#e8e3d8] shadow-sm text-left mb-12 relative overflow-hidden hover:shadow-md transition-shadow duration-300"
      >
        <!-- Corner Botanicals -->
        <BotanicalCorner customClass="absolute top-2.5 left-2.5 opacity-35" />
        <BotanicalCorner customClass="absolute bottom-2.5 right-2.5 transform rotate-180 opacity-35" />

        <h3 
          v-reveal:fade-up="{ delay: 220 }"
          class="font-italiana text-2xl text-charcoal-900 font-normal mb-5 text-center"
        >
          Kirimkan Ucapan
        </h3>

        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label for="input-name" class="block font-cinzel text-xs font-semibold text-charcoal-800 mb-1">
              Nama Anda
            </label>
            <input 
              id="input-name"
              v-model="form.name"
              type="text" 
              class="w-full px-4 py-2.5 rounded-xl border border-[#dcd6ca] text-sm focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-400/20 transition-all bg-white"
              placeholder="Contoh: Budi & Keluarga"
              required
            />
          </div>

          <div>
            <label for="select-attendance" class="block font-cinzel text-xs font-semibold text-charcoal-800 mb-1">
              Konfirmasi Kehadiran
            </label>
            <select 
              id="select-attendance"
              v-model="form.attendance" 
              class="w-full px-4 py-2.5 rounded-xl border border-[#dcd6ca] text-sm focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-400/20 transition-all bg-white"
            >
              <option value="hadir">✅ Hadir</option>
              <option value="masih_ragu">🤔 Masih Ragu</option>
              <option value="tidak_hadir">❌ Tidak Hadir</option>
            </select>
          </div>

          <div>
            <label for="textarea-message" class="block font-cinzel text-xs font-semibold text-charcoal-800 mb-1">
              Pesan & Doa
            </label>
            <textarea 
              id="textarea-message"
              v-model="form.message"
              rows="3" 
              class="w-full px-4 py-2.5 rounded-xl border border-[#dcd6ca] text-sm focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-400/20 transition-all bg-white"
              placeholder="Tuliskan doa restu untuk Rohim & Zahro..."
              required
            ></textarea>
          </div>

          <div v-if="successMessage" class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center font-sans shadow-sm">
            <i class="fa-solid fa-circle-check text-base mr-2.5 text-emerald-600"></i>
            <div>
              <p class="font-bold">Alhamdulillah!</p>
              <p>{{ successMessage }}</p>
            </div>
          </div>

          <div v-if="errorMessage" class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center font-sans">
            <i class="fa-solid fa-circle-exclamation mr-2"></i>
            {{ errorMessage }}
          </div>

          <button 
            id="btn-submit-wish"
            type="submit" 
            class="btn-solid-gold w-full text-xs py-3 mt-2" 
            :disabled="isSubmitting"
          >
            <i v-if="isSubmitting" class="fa-solid fa-spinner fa-spin mr-2"></i>
            <i v-else class="fa-solid fa-paper-plane mr-2"></i>
            {{ isSubmitting ? 'Mengirim...' : 'Kirim Ucapan' }}
          </button>
        </form>
      </div>

      <!-- Wishes List with v-reveal -->
      <div v-reveal="{ delay: 150 }" class="text-left">
        <h3 class="font-italiana text-2xl text-charcoal-900 font-normal mb-6 text-center">
          Daftar Ucapan ({{ totalWishes }})
        </h3>

        <div v-if="isLoading && wishes.length === 0" class="text-center py-10 bg-alabaster rounded-2xl border border-dashed border-[#dcd6ca]">
          <i class="fa-solid fa-circle-notch fa-spin text-xl text-gold-600"></i>
          <p class="font-sans text-xs text-charcoal-500 mt-2">Memuat ucapan...</p>
        </div>

        <div v-else-if="wishes.length === 0" class="text-center py-10 bg-alabaster rounded-2xl border border-dashed border-[#dcd6ca]">
          <i class="fa-regular fa-comment-dots text-3xl text-charcoal-400"></i>
          <p class="font-sans text-xs text-charcoal-500 mt-2">Belum ada ucapan. Jadilah yang pertama memberikan ucapan!</p>
        </div>

        <div v-else class="space-y-3.5 max-h-[500px] overflow-y-auto pr-1">
          <div 
            v-for="wish in wishes" 
            :key="wish.id" 
            class="bg-alabaster p-4 rounded-2xl border border-[#e8e3d8] shadow-sm flex items-start gap-3.5 transition-all hover:border-gold-400"
          >
            <!-- Avatar -->
            <div class="w-10 h-10 rounded-full bg-white border border-[#e0d9cb] text-gold-700 font-cinzel font-bold text-xs flex items-center justify-center flex-shrink-0 shadow-sm">
              {{ getInitials(wish.name) }}
            </div>

            <!-- Content -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2 mb-1">
                <h4 class="font-sans text-sm font-semibold text-charcoal-900 truncate">{{ wish.name }}</h4>
                <span :class="['px-2 py-0.5 rounded-full text-[10px] font-medium font-sans', getBadgeClass(wish.attendance)]">
                  {{ formatAttendance(wish.attendance) }}
                </span>
              </div>
              <p class="font-sans text-xs text-charcoal-700 leading-relaxed break-words">{{ wish.message }}</p>
              
              <!-- Footer with time & Like button -->
              <div class="flex items-center justify-between mt-2 pt-1 border-t border-[#ede8df]">
                <span class="font-sans text-[10px] text-charcoal-400">{{ formatDate(wish.created_at) }}</span>
                
                <!-- Love / Like Reaction Button -->
                <button 
                  type="button"
                  class="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-sans font-medium transition-all duration-200 cursor-pointer"
                  :class="isWishLiked(wish.id) 
                    ? 'text-rose-600 bg-rose-50 border border-rose-200' 
                    : 'text-charcoal-500 hover:text-rose-600 bg-white border border-[#e2dcd2] hover:border-rose-300'"
                  @click="handleLike(wish)"
                  :title="isWishLiked(wish.id) ? 'Anda menyukai doa ini' : 'Beri tanda suka'"
                  aria-label="Beri tanda suka pada ucapan"
                >
                  <i :class="isWishLiked(wish.id) ? 'fa-solid fa-heart text-rose-500 scale-110' : 'fa-regular fa-heart'"></i>
                  <span class="text-[11px] font-semibold">{{ wish.likes || 0 }}</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Load More Button -->
          <div v-if="hasMore" class="text-center pt-4">
            <button 
              id="btn-load-more-wishes"
              type="button" 
              class="px-4 py-2 rounded-full border border-[#d5cfc4] text-charcoal-700 hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-colors font-cinzel text-xs font-semibold"
              :disabled="isLoadingMore"
              @click="loadMore"
            >
              <i v-if="isLoadingMore" class="fa-solid fa-spinner fa-spin mr-1"></i>
              {{ isLoadingMore ? 'Memuat...' : 'Lihat Ucapan Lainnya' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import confetti from 'canvas-confetti'
import { wishesApi } from '../services/api'
import { useGuest } from '../composables/useGuest'
import BotanicalDivider from './BotanicalDivider.vue'
import BotanicalCorner from './BotanicalCorner.vue'
import FloralBouquet from './FloralBouquet.vue'

const { guestName } = useGuest()

const wishes = ref([])
const totalWishes = ref(0)
const currentPage = ref(1)
const totalPages = ref(1)
const hasMore = ref(false)

const isLoading = ref(false)
const isLoadingMore = ref(false)
const isSubmitting = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

// Track liked wish IDs in localStorage
const likedWishesSet = ref(new Set())

const loadLikedWishes = () => {
  try {
    const saved = localStorage.getItem('rz_liked_wishes')
    if (saved) {
      likedWishesSet.value = new Set(JSON.parse(saved))
    }
  } catch (err) {
    console.warn('Could not read liked wishes from localStorage:', err)
  }
}

const isWishLiked = (id) => {
  return likedWishesSet.value.has(id)
}

const handleLike = async (wish) => {
  if (isWishLiked(wish.id)) return // Already liked

  try {
    // Optimistic update
    wish.likes = (wish.likes || 0) + 1
    likedWishesSet.value.add(wish.id)
    localStorage.setItem('rz_liked_wishes', JSON.stringify([...likedWishesSet.value]))

    // Send API request
    const res = await wishesApi.likeWish(wish.id)
    if (res.data && res.data.likes !== undefined) {
      wish.likes = res.data.likes
    }
  } catch (err) {
    console.error('Like failed:', err)
  }
}

const stats = reactive({
  total: 0,
  attendance: {
    hadir: 0,
    tidak_hadir: 0,
    masih_ragu: 0
  }
})

const form = reactive({
  name: '',
  attendance: 'hadir',
  message: ''
})

watch(guestName, (newVal) => {
  if (newVal && newVal !== 'Bapak/Ibu/Saudara/i' && !form.name) {
    form.name = newVal
  }
}, { immediate: true })

const fireGoldConfetti = () => {
  confetti({
    particleCount: 40,
    angle: 60,
    spread: 55,
    origin: { x: 0.15, y: 0.7 },
    colors: ['#c5a059', '#dfce90', '#ffffff', '#e8d9b1', '#d1b866']
  })
  confetti({
    particleCount: 40,
    angle: 120,
    spread: 55,
    origin: { x: 0.85, y: 0.7 },
    colors: ['#c5a059', '#dfce90', '#ffffff', '#e8d9b1', '#d1b866']
  })
  setTimeout(() => {
    confetti({
      particleCount: 35,
      spread: 90,
      origin: { x: 0.5, y: 0.6 },
      colors: ['#c5a059', '#ffffff', '#dfce90']
    })
  }, 220)
}

const fetchStats = async () => {
  try {
    const res = await wishesApi.getCounts()
    stats.total = res.data.total
    stats.attendance = res.data.attendance
  } catch (err) {
    console.warn('Could not fetch stats:', err)
  }
}

const fetchWishes = async (page = 1) => {
  if (page === 1) {
    isLoading.value = true
  } else {
    isLoadingMore.value = true
  }

  try {
    const res = await wishesApi.getWishes(page, 10)
    if (page === 1) {
      wishes.value = res.data.data
    } else {
      wishes.value = [...wishes.value, ...res.data.data]
    }
    totalWishes.value = res.data.total
    currentPage.value = res.data.page
    totalPages.value = res.data.total_pages
    hasMore.value = currentPage.value < totalPages.value
  } catch (err) {
    console.error('Error fetching wishes:', err)
  } finally {
    isLoading.value = false
    isLoadingMore.value = false
  }
}

const loadMore = () => {
  if (hasMore.value && !isLoadingMore.value) {
    fetchWishes(currentPage.value + 1)
  }
}

const handleSubmit = async () => {
  if (!form.name.trim() || !form.message.trim()) return

  isSubmitting.value = true
  errorMessage.value = ''
  successMessage.value = ''

  try {
    const res = await wishesApi.postWish({
      name: form.name.trim(),
      attendance: form.attendance,
      message: form.message.trim()
    })

    successMessage.value = 'Terima kasih atas doa restu Anda!'
    form.message = ''
    
    // Trigger celebratory gold confetti
    fireGoldConfetti()

    if (res.data && res.data.data) {
      wishes.value.unshift(res.data.data)
      totalWishes.value += 1
    }

    fetchStats()

    setTimeout(() => {
      successMessage.value = ''
    }, 5000)
  } catch (err) {
    console.error('Submit wish failed:', err)
    errorMessage.value = 'Gagal mengirim ucapan. Silakan coba kembali.'
  } finally {
    isSubmitting.value = false
  }
}

const getInitials = (name) => {
  if (!name) return '?'
  const parts = name.trim().split(' ')
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase()
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
}

const formatAttendance = (val) => {
  switch (val) {
    case 'hadir': return 'Hadir'
    case 'tidak_hadir': return 'Tidak Hadir'
    case 'masih_ragu': return 'Ragu-ragu'
    default: return val
  }
}

const getBadgeClass = (val) => {
  switch (val) {
    case 'hadir': return 'bg-emerald-50 text-emerald-800 border border-emerald-200'
    case 'tidak_hadir': return 'bg-rose-50 text-rose-800 border border-rose-200'
    case 'masih_ragu': return 'bg-amber-50 text-amber-800 border border-amber-200'
    default: return 'bg-gray-50 text-gray-800 border border-gray-200'
  }
}

// Display date explicitly formatted as WIB time
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  try {
    const parts = dateStr.match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/)
    if (parts) {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
      const day = parseInt(parts[3], 10)
      const month = months[parseInt(parts[2], 10) - 1]
      const year = parts[1]
      const time = `${parts[4]}:${parts[5]}`
      return `${day} ${month} ${year}, ${time} WIB`
    }
    const d = new Date(dateStr)
    return d.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }) + ' WIB'
  } catch {
    return dateStr + ' WIB'
  }
}

onMounted(() => {
  loadLikedWishes()
  fetchWishes(1)
  fetchStats()
})
</script>
