<template>
  <div class="min-h-screen bg-[#faf9f6] text-charcoal-900 font-sans pb-16">
    <!-- Top Navigation Bar -->
    <header class="bg-white border-b border-[#e8e4dc] sticky top-0 z-30 shadow-xs">
      <div class="max-w-6xl mx-auto px-3.5 sm:px-6 h-16 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gold-50 text-gold-700 border border-gold-300/70 flex items-center justify-center font-bold text-xs sm:text-sm shadow-xs flex-shrink-0">
            RZ
          </div>
          <div class="min-w-0">
            <h1 class="text-sm sm:text-base font-bold text-charcoal-900 leading-tight truncate">
              Admin & Pengantin
            </h1>
            <span class="text-[11px] text-charcoal-500 block truncate">Rohim & Zahro Portal</span>
          </div>
        </div>

        <div class="flex items-center gap-2 flex-shrink-0">
          <a 
            href="/" 
            target="_blank" 
            class="px-3 sm:px-4 py-2 rounded-xl border border-[#d5cfc4] hover:border-gold-500 text-charcoal-700 hover:text-gold-700 text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 bg-white shadow-xs"
          >
            <i class="fa-solid fa-arrow-up-right-from-square text-xs text-gold-600"></i>
            <span class="hidden sm:inline">Lihat Undangan</span>
            <span class="sm:hidden">Undangan</span>
          </a>

          <button 
            v-if="isAuthenticated"
            type="button" 
            class="px-3 sm:px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
            @click="handleLogout"
          >
            <i class="fa-solid fa-right-from-bracket text-xs"></i>
            <span>Keluar</span>
          </button>
        </div>
      </div>
    </header>

    <!-- 1. LOGIN GATE SCREEN (If not authenticated) -->
    <main v-if="!isAuthenticated" class="max-w-md mx-auto px-4 pt-12 sm:pt-20 animate-fade-in">
      <div class="bg-white rounded-3xl border border-[#e8e4dc] p-6 sm:p-9 shadow-lg text-center relative overflow-hidden">
        <div class="w-16 h-16 rounded-2xl bg-gold-50 text-gold-600 border border-gold-200 flex items-center justify-center mx-auto mb-4 text-2xl shadow-xs">
          <i class="fa-solid fa-lock"></i>
        </div>

        <h2 class="text-2xl sm:text-3xl font-bold text-charcoal-900 tracking-tight mb-2">
          Portal Pengantin
        </h2>
        <p class="text-xs sm:text-sm text-charcoal-600 mb-6 leading-relaxed">
          Silakan masukkan kata sandi khusus untuk mengelola ucapan tamu & membuat tautan undangan WhatsApp.
        </p>

        <form @submit.prevent="handleLogin" class="space-y-4 text-left">
          <div>
            <label for="admin-password" class="block text-xs sm:text-sm font-semibold text-charcoal-800 mb-1.5">
              Kata Sandi Admin
            </label>
            <div class="relative">
              <input 
                id="admin-password"
                v-model="passwordInput"
                :type="showPassword ? 'text' : 'password'" 
                class="w-full px-4 py-3 pr-11 rounded-xl border border-[#dcd6ca] text-sm focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-400/20 bg-alabaster transition-all font-sans"
                placeholder="Masukkan kata sandi..."
                required
                autocomplete="current-password"
              />
              <button 
                type="button" 
                class="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal-700 text-sm cursor-pointer p-1.5"
                @click="showPassword = !showPassword"
                :aria-label="showPassword ? 'Sembunyikan sandi' : 'Tampilkan sandi'"
              >
                <i :class="showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
              </button>
            </div>
          </div>

          <div v-if="loginError" class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-center">
            <i class="fa-solid fa-circle-exclamation mr-2 text-sm flex-shrink-0"></i>
            <span>{{ loginError }}</span>
          </div>

          <button 
            id="btn-admin-login"
            type="submit" 
            class="btn-solid-gold w-full text-xs sm:text-sm py-3.5 mt-2 font-sans font-semibold tracking-wide"
            :disabled="isLoggingIn"
          >
            <i v-if="isLoggingIn" class="fa-solid fa-spinner fa-spin mr-2"></i>
            <i v-else class="fa-solid fa-key mr-2"></i>
            {{ isLoggingIn ? 'Memverifikasi...' : 'Masuk ke Panel' }}
          </button>
        </form>

        <div class="mt-6 pt-5 border-t border-[#ede8df] text-xs text-charcoal-400 font-medium">
          Pernikahan Rohim & Zahro
        </div>
      </div>
    </main>

    <!-- 2. AUTHENTICATED DASHBOARD -->
    <main v-else class="max-w-6xl mx-auto px-3.5 sm:px-6 pt-5 sm:pt-8 animate-fade-in">
      <!-- Tabs Navigation (Responsive Pills) -->
      <div class="grid grid-cols-2 gap-2 mb-6 sm:flex sm:items-center sm:gap-3 border-b border-[#e2dcd2] pb-3">
        <button 
          type="button" 
          class="w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer text-center"
          :class="activeTab === 'generator' 
            ? 'bg-charcoal-900 text-white shadow-sm' 
            : 'bg-white text-charcoal-700 hover:text-charcoal-900 border border-[#e0d9cb] hover:bg-alabaster'"
          @click="activeTab = 'generator'"
        >
          <i class="fa-brands fa-whatsapp text-emerald-400 text-sm"></i>
          <span>Generator WhatsApp</span>
        </button>

        <button 
          type="button" 
          class="w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer text-center"
          :class="activeTab === 'wishes' 
            ? 'bg-charcoal-900 text-white shadow-sm' 
            : 'bg-white text-charcoal-700 hover:text-charcoal-900 border border-[#e0d9cb] hover:bg-alabaster'"
          @click="activeTab = 'wishes'"
        >
          <i class="fa-solid fa-comments text-gold-600 text-sm"></i>
          <span>Moderasi Ucapan ({{ totalWishes }})</span>
        </button>
      </div>

      <!-- Feedback Toast Notification -->
      <div 
        v-if="toastMessage" 
        class="fixed bottom-6 right-6 z-50 bg-charcoal-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 text-xs sm:text-sm font-medium animate-fade-in border border-white/10 max-w-[90vw]"
      >
        <i class="fa-solid fa-circle-check text-emerald-400 text-base flex-shrink-0"></i>
        <span>{{ toastMessage }}</span>
      </div>

      <!-- TAB 1: WHATSAPP SHARE GENERATOR -->
      <div v-if="activeTab === 'generator'" class="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8">
        <!-- Form Generator Column -->
        <div class="lg:col-span-6 space-y-5">
          <div class="bg-white rounded-3xl border border-[#e8e4dc] p-5 sm:p-7 shadow-xs">
            <div class="flex items-center gap-3 mb-5">
              <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center text-lg flex-shrink-0">
                <i class="fa-brands fa-whatsapp"></i>
              </div>
              <div>
                <h3 class="text-lg sm:text-xl font-bold text-charcoal-900 leading-snug">
                  Generator Tautan Undangan
                </h3>
                <p class="text-xs text-charcoal-600">
                  Buat tautan personal dan pesan undangan WhatsApp untuk tamu undangan Anda.
                </p>
              </div>
            </div>

            <div class="space-y-4">
              <div>
                <label class="block text-xs sm:text-sm font-semibold text-charcoal-800 mb-1.5">
                  Nama Tamu / Penerima
                </label>
                <input 
                  v-model="guestInput"
                  type="text" 
                  class="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-[#dcd6ca] text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 bg-alabaster transition-all"
                  placeholder="Contoh: Budi Santoso atau Keluarga Besar H. Mansyur"
                />
                <span class="text-[11px] sm:text-xs text-charcoal-500 mt-1.5 block leading-normal">
                  *Ketik nama tamu undangan. Tautan web otomatis menyesuaikan dengan format nama tamu.
                </span>
              </div>

              <div>
                <label class="block text-xs sm:text-sm font-semibold text-charcoal-800 mb-1.5">
                  Nomor WhatsApp Tujuan (Opsional)
                </label>
                <input 
                  v-model="phoneInput"
                  type="tel" 
                  class="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-[#dcd6ca] text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 bg-alabaster transition-all"
                  placeholder="Contoh: 08123456789 atau biarkan kosong"
                />
                <span class="text-[11px] sm:text-xs text-charcoal-500 mt-1 block leading-normal">
                  *Bila dikosongkan, Anda dapat memilih kontak langsung di aplikasi WhatsApp.
                </span>
              </div>

              <!-- Generated Link Display Box -->
              <div class="p-3.5 sm:p-4 rounded-2xl bg-alabaster border border-[#e2dcd2]">
                <span class="text-xs font-semibold text-charcoal-700 uppercase tracking-wider block mb-1.5">
                  Tautan Undangan Personal:
                </span>
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <span class="font-mono text-xs sm:text-sm text-emerald-800 break-all font-semibold select-all bg-white px-3 py-1.5 rounded-lg border border-[#e0d9cb]">
                    {{ generatedLink }}
                  </span>
                  <button 
                    type="button" 
                    class="px-3 py-1.5 rounded-xl bg-white border border-[#d5cfc4] hover:border-gold-500 text-charcoal-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex-shrink-0 flex items-center justify-center gap-1.5 shadow-2xs self-end sm:self-auto"
                    @click="copyLinkOnly"
                    title="Salin tautan saja"
                  >
                    <i class="fa-regular fa-copy text-gold-600"></i>
                    <span>Salin Link</span>
                  </button>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="space-y-2.5 pt-2">
                <a 
                  :href="whatsappUrl" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  class="w-full py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all active:scale-[0.99]"
                  @click="saveToRecentGuests"
                >
                  <i class="fa-brands fa-whatsapp text-lg"></i>
                  <span>Buka & Kirim ke WhatsApp</span>
                </a>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button 
                    type="button" 
                    class="w-full py-2.5 px-3 rounded-xl bg-white border border-[#d5cfc4] hover:border-gold-500 text-charcoal-800 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs"
                    @click="copyMessage"
                  >
                    <i class="fa-regular fa-copy text-gold-600"></i>
                    <span>Salin Teks Pesan</span>
                  </button>

                  <button 
                    type="button" 
                    class="w-full py-2.5 px-3 rounded-xl bg-white border border-[#d5cfc4] hover:border-gold-500 text-charcoal-800 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs"
                    @click="saveToRecentGuestsManual"
                  >
                    <i class="fa-solid fa-bookmark text-emerald-600"></i>
                    <span>Simpan ke Riwayat</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Preview Column & History -->
        <div class="lg:col-span-6 space-y-5">
          <!-- Message Preview Box -->
          <div class="bg-white rounded-3xl border border-[#e8e4dc] p-5 sm:p-7 shadow-xs">
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs sm:text-sm font-bold text-charcoal-800 uppercase tracking-wider">
                Pratinjau Pesan WhatsApp
              </span>
              <span class="text-[11px] text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 font-semibold">
                Format Islami Santun
              </span>
            </div>

            <div class="p-4 rounded-2xl bg-[#fbfbfa] border border-[#e2dcd2] text-xs sm:text-sm text-charcoal-800 whitespace-pre-line leading-relaxed max-h-80 overflow-y-auto select-all shadow-inner font-sans">
              {{ formattedMessage }}
            </div>
          </div>

          <!-- Recent Guest Links Table -->
          <div class="bg-white rounded-3xl border border-[#e8e4dc] p-5 sm:p-7 shadow-xs">
            <div class="flex items-center justify-between mb-4">
              <h4 class="text-xs sm:text-sm font-bold text-charcoal-800 uppercase tracking-wider">
                Riwayat Tamu Dibuat ({{ recentGuests.length }})
              </h4>
              <button 
                v-if="recentGuests.length > 0" 
                type="button" 
                class="text-xs text-rose-600 hover:text-rose-700 font-semibold cursor-pointer"
                @click="clearRecentGuests"
              >
                Hapus Semua
              </button>
            </div>

            <div v-if="recentGuests.length === 0" class="text-center py-6 text-charcoal-400 text-xs">
              Belum ada riwayat pembuatan link. Masukkan nama tamu di formulir untuk mulai.
            </div>

            <div v-else class="space-y-2.5 max-h-64 overflow-y-auto pr-1">
              <div 
                v-for="(item, idx) in recentGuests" 
                :key="idx"
                class="flex items-center justify-between p-3 sm:p-3.5 rounded-xl bg-alabaster border border-[#e8e4dc] text-xs gap-2"
              >
                <div class="min-w-0 flex-1">
                  <p class="font-bold text-charcoal-900 text-xs sm:text-sm truncate">{{ item.name }}</p>
                  <p class="text-[11px] text-charcoal-500 truncate mt-0.5">{{ item.url }}</p>
                </div>
                <div class="flex items-center gap-1.5 flex-shrink-0">
                  <a 
                    :href="item.whatsappUrl" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors flex items-center justify-center"
                    title="Kirim ke WhatsApp"
                  >
                    <i class="fa-brands fa-whatsapp text-sm"></i>
                  </a>
                  <button 
                    type="button" 
                    class="w-8 h-8 rounded-lg bg-white text-charcoal-700 hover:text-gold-700 border border-[#d5cfc4] transition-colors cursor-pointer flex items-center justify-center"
                    @click="copyCustomLink(item.url)"
                    title="Salin Link"
                  >
                    <i class="fa-regular fa-copy text-xs"></i>
                  </button>
                  <button 
                    type="button" 
                    class="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 transition-colors cursor-pointer flex items-center justify-center"
                    @click="removeRecentGuest(idx)"
                    title="Hapus dari riwayat"
                  >
                    <i class="fa-solid fa-xmark text-xs"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 2: WISHES MODERATION -->
      <div v-if="activeTab === 'wishes'" class="space-y-5 sm:space-y-6">
        <!-- Stats Row (Responsive 2 cols mobile, 4 cols desktop) -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div class="bg-white p-4 sm:p-5 rounded-2xl border border-[#e8e4dc] shadow-xs">
            <span class="text-xs font-bold text-charcoal-500 uppercase tracking-wider block">Total Ucapan</span>
            <span class="text-2xl sm:text-3xl font-extrabold text-charcoal-900 mt-1 block tracking-tight">{{ stats.total }}</span>
          </div>
          <div class="bg-white p-4 sm:p-5 rounded-2xl border border-emerald-200 shadow-xs">
            <span class="text-xs font-bold text-emerald-700 uppercase tracking-wider block">Konfirmasi Hadir</span>
            <span class="text-2xl sm:text-3xl font-extrabold text-emerald-700 mt-1 block tracking-tight">{{ stats.attendance.hadir }}</span>
          </div>
          <div class="bg-white p-4 sm:p-5 rounded-2xl border border-amber-200 shadow-xs">
            <span class="text-xs font-bold text-amber-700 uppercase tracking-wider block">Masih Ragu</span>
            <span class="text-2xl sm:text-3xl font-extrabold text-amber-700 mt-1 block tracking-tight">{{ stats.attendance.masih_ragu }}</span>
          </div>
          <div class="bg-white p-4 sm:p-5 rounded-2xl border border-rose-200 shadow-xs">
            <span class="text-xs font-bold text-rose-700 uppercase tracking-wider block">Tidak Hadir</span>
            <span class="text-2xl sm:text-3xl font-extrabold text-rose-700 mt-1 block tracking-tight">{{ stats.attendance.tidak_hadir }}</span>
          </div>
        </div>

        <!-- Search & Filter Controls (100% Mobile Responsive) -->
        <div class="bg-white rounded-3xl border border-[#e8e4dc] p-4 sm:p-6 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div class="relative w-full sm:w-80">
            <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-400 text-xs"></i>
            <input 
              v-model="searchQuery"
              type="text" 
              class="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#dcd6ca] text-xs sm:text-sm focus:outline-none focus:border-gold-500 bg-alabaster transition-all"
              placeholder="Cari nama tamu atau isi doa..."
            />
          </div>

          <div class="flex items-center gap-2.5 w-full sm:w-auto">
            <div class="flex items-center gap-2 flex-1 sm:flex-initial">
              <label for="select-admin-filter" class="text-xs font-bold text-charcoal-700 hidden sm:inline">Filter:</label>
              <select 
                id="select-admin-filter"
                v-model="attendanceFilter" 
                class="w-full sm:w-auto px-3.5 py-2.5 rounded-xl border border-[#dcd6ca] text-xs sm:text-sm bg-alabaster focus:outline-none focus:border-gold-500 font-medium text-charcoal-800"
              >
                <option value="all">Semua Status</option>
                <option value="hadir">✅ Hadir</option>
                <option value="masih_ragu">🤔 Masih Ragu</option>
                <option value="tidak_hadir">❌ Tidak Hadir</option>
              </select>
            </div>

            <button 
              type="button" 
              class="px-3.5 py-2.5 rounded-xl border border-[#d5cfc4] hover:border-gold-500 text-charcoal-800 text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 bg-white cursor-pointer flex-shrink-0 shadow-2xs"
              @click="loadAllWishes"
              :disabled="isLoadingWishes"
            >
              <i :class="['fa-solid fa-arrows-rotate text-xs text-gold-600', { 'fa-spin': isLoadingWishes }]"></i>
              <span class="hidden sm:inline">Segarkan</span>
            </button>
          </div>
        </div>

        <!-- Wishes List -->
        <div class="bg-white rounded-3xl border border-[#e8e4dc] p-5 sm:p-7 shadow-xs">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-5">
            <h3 class="text-lg sm:text-xl font-bold text-charcoal-900 leading-snug">
              Daftar Ucapan Tamu ({{ filteredWishes.length }})
            </h3>
            <span class="text-xs text-charcoal-500">
              Menampilkan ucapan yang tersimpan di database
            </span>
          </div>

          <div v-if="isLoadingWishes" class="text-center py-12 text-charcoal-400">
            <i class="fa-solid fa-circle-notch fa-spin text-2xl text-gold-600"></i>
            <p class="text-xs sm:text-sm mt-2 font-medium">Memuat data ucapan...</p>
          </div>

          <div v-else-if="filteredWishes.length === 0" class="text-center py-12 text-charcoal-400 bg-alabaster rounded-2xl border border-dashed border-[#dcd6ca]">
            <i class="fa-regular fa-comments text-3xl mb-2"></i>
            <p class="text-xs sm:text-sm font-medium">Tidak ada ucapan yang sesuai dengan pencarian atau filter.</p>
          </div>

          <div v-else class="space-y-3.5">
            <div 
              v-for="wish in filteredWishes" 
              :key="wish.id"
              class="p-4 sm:p-5 rounded-2xl bg-alabaster border border-[#e8e4dc] hover:border-gold-300 transition-all flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4"
            >
              <div class="flex items-start gap-3 sm:gap-3.5 min-w-0 flex-1">
                <!-- Avatar Initial -->
                <div class="w-10 h-10 rounded-xl bg-white border border-[#e0d9cb] text-gold-700 font-bold text-xs flex items-center justify-center flex-shrink-0 shadow-xs">
                  {{ getInitials(wish.name) }}
                </div>

                <!-- Wish Content -->
                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-center gap-2 mb-1.5">
                    <h4 class="text-xs sm:text-sm font-bold text-charcoal-900">{{ wish.name }}</h4>
                    <span :class="['px-2.5 py-0.5 rounded-full text-[11px] font-semibold', getBadgeClass(wish.attendance)]">
                      {{ formatAttendance(wish.attendance) }}
                    </span>
                    <span class="text-[11px] text-charcoal-500 flex items-center gap-1 font-medium">
                      <i class="fa-regular fa-clock text-[10px]"></i>
                      {{ wish.created_at }} WIB
                    </span>
                    <span class="text-[11px] text-rose-600 font-semibold flex items-center gap-1 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100">
                      <i class="fa-solid fa-heart text-[10px]"></i>
                      {{ wish.likes || 0 }} Suka
                    </span>
                  </div>

                  <p class="text-xs sm:text-sm text-charcoal-800 leading-relaxed break-words bg-white p-3.5 rounded-xl border border-[#ede8df] mt-2 font-sans shadow-2xs">
                    {{ wish.message }}
                  </p>
                </div>
              </div>

              <!-- Delete Action Button -->
              <div class="flex items-center justify-end sm:justify-start flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#ece6db]">
                <button 
                  type="button" 
                  class="px-3.5 py-1.5 rounded-xl bg-white hover:bg-rose-600 text-rose-600 hover:text-white border border-rose-200 hover:border-rose-600 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  @click="openDeleteConfirm(wish)"
                >
                  <i class="fa-regular fa-trash-can text-xs"></i>
                  <span>Hapus</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- 3. DELETE CONFIRMATION MODAL -->
    <div 
      v-if="wishToDelete" 
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in"
    >
      <div class="bg-white rounded-3xl border border-[#e8e4dc] p-6 sm:p-7 max-w-sm w-full shadow-2xl text-center">
        <div class="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center mx-auto mb-3 text-xl">
          <i class="fa-solid fa-triangle-exclamation"></i>
        </div>

        <h4 class="text-xl sm:text-2xl font-bold text-charcoal-900 mb-2">
          Hapus Ucapan?
        </h4>

        <p class="text-xs sm:text-sm text-charcoal-600 mb-5 leading-relaxed">
          Apakah Anda yakin ingin menghapus ucapan dari <strong class="text-charcoal-900">{{ wishToDelete.name }}</strong>?
          <br>
          <span class="text-rose-600 text-xs block mt-1 font-medium">*Ucapan yang dihapus tidak dapat dipulihkan kembali.</span>
        </p>

        <div class="grid grid-cols-2 gap-3">
          <button 
            type="button" 
            class="py-2.5 px-4 rounded-xl bg-alabaster border border-[#d5cfc4] hover:bg-white text-charcoal-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            :disabled="isDeleting"
            @click="wishToDelete = null"
          >
            Batal
          </button>

          <button 
            type="button" 
            class="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-sm"
            :disabled="isDeleting"
            @click="confirmDeleteWish"
          >
            <i v-if="isDeleting" class="fa-solid fa-spinner fa-spin mr-1"></i>
            {{ isDeleting ? 'Menghapus...' : 'Ya, Hapus' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { wishesApi } from '../services/api'

// Auth State
const isAuthenticated = ref(false)
const passwordInput = ref('')
const showPassword = ref(false)
const loginError = ref('')
const isLoggingIn = ref(false)

// Tab State: 'generator' | 'wishes'
const activeTab = ref('generator')
const toastMessage = ref('')

const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 3000)
}

// Check session on mount
onMounted(() => {
  const savedAuth = sessionStorage.getItem('rz_admin_session') || localStorage.getItem('rz_admin_session')
  if (savedAuth === 'rohimzahro') {
    isAuthenticated.value = true
    loadAllWishes()
    loadRecentGuests()
  }
})

// Login handler
const handleLogin = async () => {
  if (!passwordInput.value.trim()) return
  loginError.value = ''
  isLoggingIn.value = true

  try {
    const res = await wishesApi.verifyAdmin(passwordInput.value.trim())
    if (res.data && res.data.success) {
      isAuthenticated.value = true
      sessionStorage.setItem('rz_admin_session', 'rohimzahro')
      localStorage.setItem('rz_admin_session', 'rohimzahro')
      passwordInput.value = ''
      showToast('Berhasil masuk ke panel pengantin!')
      loadAllWishes()
      loadRecentGuests()
    } else {
      loginError.value = 'Kata sandi admin salah. Silakan coba kembali.'
    }
  } catch (err) {
    loginError.value = 'Kata sandi admin salah. Silakan coba kembali.'
  } finally {
    isLoggingIn.value = false
  }
}

// Logout handler
const handleLogout = () => {
  isAuthenticated.value = false
  sessionStorage.removeItem('rz_admin_session')
  localStorage.removeItem('rz_admin_session')
  showToast('Anda telah keluar dari panel admin.')
}

// ==========================================
// TAB 1: WHATSAPP SHARE GENERATOR LOGIC
// ==========================================
const guestInput = ref('')
const phoneInput = ref('')
const recentGuests = ref([])

const loadRecentGuests = () => {
  try {
    const saved = localStorage.getItem('rz_recent_guests')
    if (saved) {
      recentGuests.value = JSON.parse(saved)
    }
  } catch (err) {
    console.warn('Could not load recent guests:', err)
  }
}

const saveRecentGuestsToStorage = () => {
  try {
    localStorage.setItem('rz_recent_guests', JSON.stringify(recentGuests.value))
  } catch (err) {
    console.warn('Could not save recent guests:', err)
  }
}

// Generate path parameter e.g. "mhcode" or "urip+a15"
const formattedGuestPath = computed(() => {
  const trimmed = guestInput.value.trim()
  if (!trimmed) return ''
  return trimmed.replace(/\s+/g, '+')
})

const displayGuestName = computed(() => {
  return guestInput.value.trim() || 'Bapak/Ibu/Saudara/i'
})

const baseUrl = computed(() => {
  if (typeof window !== 'undefined') {
    return window.location.origin
  }
  return 'https://rohim-zahro.my.id'
})

const generatedLink = computed(() => {
  if (formattedGuestPath.value) {
    return `${baseUrl.value}/${formattedGuestPath.value}`
  }
  return baseUrl.value
})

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
    showToast('Pesan WhatsApp berhasil disalin!')
    saveToRecentGuests()
  } catch (err) {
    console.error('Copy message failed:', err)
  }
}

const copyLinkOnly = async () => {
  try {
    await navigator.clipboard.writeText(generatedLink.value)
    showToast('Tautan undangan berhasil disalin!')
  } catch (err) {
    console.error('Copy link failed:', err)
  }
}

const copyCustomLink = async (url) => {
  try {
    await navigator.clipboard.writeText(url)
    showToast('Tautan berhasil disalin!')
  } catch (err) {
    console.error('Copy failed:', err)
  }
}

const saveToRecentGuests = () => {
  const name = guestInput.value.trim()
  if (!name) return

  // Prevent duplicate top item
  const existingIdx = recentGuests.value.findIndex(g => g.name.toLowerCase() === name.toLowerCase())
  if (existingIdx !== -1) {
    recentGuests.value.splice(existingIdx, 1)
  }

  recentGuests.value.unshift({
    name,
    url: generatedLink.value,
    whatsappUrl: whatsappUrl.value,
    timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
  })

  // Keep max 30 items
  if (recentGuests.value.length > 30) {
    recentGuests.value.pop()
  }

  saveRecentGuestsToStorage()
}

const saveToRecentGuestsManual = () => {
  const name = guestInput.value.trim()
  if (!name) {
    showToast('Silakan ketik nama tamu terlebih dahulu!')
    return
  }
  saveToRecentGuests()
  showToast(`Tautan untuk "${name}" disimpan ke riwayat!`)
}

const removeRecentGuest = (index) => {
  recentGuests.value.splice(index, 1)
  saveRecentGuestsToStorage()
}

const clearRecentGuests = () => {
  recentGuests.value = []
  saveRecentGuestsToStorage()
  showToast('Riwayat tamu berhasil dibersihkan.')
}

// ==========================================
// TAB 2: WISHES MODERATION LOGIC
// ==========================================
const wishes = ref([])
const totalWishes = ref(0)
const isLoadingWishes = ref(false)
const searchQuery = ref('')
const attendanceFilter = ref('all')
const wishToDelete = ref(null)
const isDeleting = ref(false)

const stats = reactive({
  total: 0,
  attendance: {
    hadir: 0,
    tidak_hadir: 0,
    masih_ragu: 0
  }
})

const loadAllWishes = async () => {
  isLoadingWishes.value = true
  try {
    const [wishesRes, countsRes] = await Promise.all([
      wishesApi.getWishes(1, 100),
      wishesApi.getCounts()
    ])

    wishes.value = wishesRes.data.data || []
    totalWishes.value = wishesRes.data.total || 0

    stats.total = countsRes.data.total || 0
    stats.attendance = countsRes.data.attendance || { hadir: 0, tidak_hadir: 0, masih_ragu: 0 }
  } catch (err) {
    console.error('Error loading wishes for admin:', err)
  } finally {
    isLoadingWishes.value = false
  }
}

const filteredWishes = computed(() => {
  let list = wishes.value

  // Attendance filter
  if (attendanceFilter.value !== 'all') {
    list = list.filter(w => w.attendance === attendanceFilter.value)
  }

  // Search query
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase().trim()
    list = list.filter(w => 
      (w.name && w.name.toLowerCase().includes(q)) || 
      (w.message && w.message.toLowerCase().includes(q))
    )
  }

  return list
})

const openDeleteConfirm = (wish) => {
  wishToDelete.value = wish
}

const confirmDeleteWish = async () => {
  if (!wishToDelete.value) return
  isDeleting.value = true

  const id = wishToDelete.value.id
  try {
    await wishesApi.deleteWish(id, 'rohimzahro')
    // Remove from local list
    wishes.value = wishes.value.filter(w => w.id !== id)
    totalWishes.value = Math.max(0, totalWishes.value - 1)
    
    // Refresh stats
    const countsRes = await wishesApi.getCounts()
    stats.total = countsRes.data.total || 0
    stats.attendance = countsRes.data.attendance || stats.attendance

    showToast('Ucapan berhasil dihapus!')
    wishToDelete.value = null
  } catch (err) {
    console.error('Delete wish failed:', err)
    showToast('Gagal menghapus ucapan. Silakan coba kembali.')
  } finally {
    isDeleting.value = false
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
</script>
