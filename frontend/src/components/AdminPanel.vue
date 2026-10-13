<template>
  <div class="min-h-screen bg-[#f0f4fb] text-[#0d1b2a] font-sans pb-16">
    <!-- ===== HEADER ADMIN ===== -->
    <header class="bg-white border-b border-[#d6e2f5] sticky top-0 z-30 shadow-xs">
      <div class="max-w-6xl mx-auto px-3.5 sm:px-6 h-16 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div
            class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-50 text-blue-700 border border-blue-300/70 flex items-center justify-center font-bold text-xs sm:text-sm shadow-xs flex-shrink-0">
            UR
          </div>
          <div class="min-w-0">
            <h1 class="text-sm sm:text-base font-bold text-[#0d1b2a] leading-tight truncate">
              Admin & Pengantin
            </h1>
            <span class="text-[11px] text-[#6b86a8] block truncate">Portal Undangan Urip & Riva</span>
          </div>
        </div>

        <div class="flex items-center gap-2 flex-shrink-0">
          <a href="/" target="_blank"
            class="px-3 sm:px-4 py-2 rounded-xl border border-[#b3c8f0] hover:border-blue-500 text-[#2c4163] hover:text-blue-700 text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 bg-white shadow-xs">
            <i class="fa-solid fa-arrow-up-right-from-square text-xs text-blue-600"></i>
            <span class="hidden sm:inline">Lihat Undangan</span>
            <span class="sm:hidden">Undangan</span>
          </a>

          <button v-if="isAuthenticated" type="button"
            class="px-3 sm:px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
            @click="handleLogout">
            <i class="fa-solid fa-right-from-bracket text-xs"></i>
            <span>Keluar</span>
          </button>
        </div>
      </div>
    </header>

    <!-- ===== TOAST NOTIFICATION ===== -->
    <div v-if="toastMessage"
      class="fixed bottom-6 right-6 z-50 bg-[#0d1b2a] text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 text-xs sm:text-sm font-medium animate-fade-in border border-white/10 max-w-[90vw]">
      <i class="fa-solid fa-circle-check text-emerald-400 text-base flex-shrink-0"></i>
      <span>{{ toastMessage }}</span>
    </div>

    <!-- ===== FORM LOGIN (Jika belum login) ===== -->
    <main v-if="!isAuthenticated" class="max-w-md mx-auto px-4 pt-12 sm:pt-20 animate-fade-in">
      <div class="bg-white rounded-3xl border border-[#d6e2f5] p-6 sm:p-9 shadow-lg text-center relative overflow-hidden">
        <div
          class="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center mx-auto mb-4 text-2xl shadow-xs">
          <i class="fa-solid fa-lock"></i>
        </div>

        <h2 class="text-2xl sm:text-3xl font-bold text-[#0d1b2a] tracking-tight mb-2">
          Portal Pengantin
        </h2>
        <p class="text-xs sm:text-sm text-[#4a6487] mb-6 leading-relaxed">
          Silakan masukkan kata sandi khusus untuk mengelola ucapan tamu & membuat tautan undangan WhatsApp.
        </p>

        <form @submit.prevent="handleLogin" class="space-y-4 text-left">
          <div>
            <label for="admin-password" class="block text-xs sm:text-sm font-semibold text-[#1b2d45] mb-1.5">
              Kata Sandi Admin
            </label>
            <div class="relative">
              <input id="admin-password" v-model="passwordInput"
                :type="showPassword ? 'text' : 'password'"
                class="w-full px-4 py-3 pr-11 rounded-xl border border-[#c0d4f5] text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-400/20 bg-[#f0f4fb] transition-all font-sans"
                placeholder="Masukkan kata sandi..." required autocomplete="current-password" />
              <button type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-[#8ca5c0] hover:text-[#2c4163] text-sm cursor-pointer p-1.5"
                @click="showPassword = !showPassword"
                :aria-label="showPassword ? 'Sembunyikan sandi' : 'Tampilkan sandi'">
                <i :class="showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
              </button>
            </div>
          </div>

          <div v-if="loginError"
            class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-center">
            <i class="fa-solid fa-circle-exclamation mr-2 text-sm flex-shrink-0"></i>
            <span>{{ loginError }}</span>
          </div>

          <button id="btn-admin-login" type="submit"
            class="btn-solid-gold w-full text-xs sm:text-sm py-3.5 mt-2 font-sans font-semibold tracking-wide flex items-center justify-center cursor-pointer"
            :disabled="isLoggingIn">
            <i v-if="isLoggingIn" class="fa-solid fa-spinner fa-spin mr-2"></i>
            <i v-else class="fa-solid fa-key mr-2"></i>
            {{ isLoggingIn ? 'Memverifikasi...' : 'Masuk ke Panel' }}
          </button>
        </form>

        <div class="mt-6 pt-5 border-t border-[#d6e2f5] text-xs text-[#8ca5c0] font-medium">
          Pernikahan Muhammad Urip & Riva Maghviroh
        </div>
      </div>
    </main>

    <!-- ===== PANEL ADMIN (Jika sudah login) ===== -->
    <main v-else class="max-w-6xl mx-auto px-3.5 sm:px-6 pt-5 sm:pt-8 animate-fade-in">
      <!-- Navigasi Tab -->
      <div class="grid grid-cols-2 gap-2 mb-6 sm:flex sm:items-center sm:gap-3 border-b border-[#e2dcd2] pb-3">
        <button type="button"
          class="w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer text-center"
          :class="activeTab === 'generator'
            ? 'bg-[#0d1b2a] text-white shadow-sm'
            : 'bg-white text-[#2c4163] hover:text-[#0d1b2a] border border-[#c0d4f5] hover:bg-[#f0f4fb]'"
          @click="activeTab = 'generator'">
          <i class="fa-brands fa-whatsapp text-emerald-400 text-sm"></i>
          <span>Generator WhatsApp</span>
        </button>

        <button type="button"
          class="w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer text-center"
          :class="activeTab === 'wishes'
            ? 'bg-[#0d1b2a] text-white shadow-sm'
            : 'bg-white text-[#2c4163] hover:text-[#0d1b2a] border border-[#c0d4f5] hover:bg-[#f0f4fb]'"
          @click="activeTab = 'wishes'">
          <i class="fa-solid fa-comments text-blue-600 text-sm"></i>
          <span>Moderasi Ucapan ({{ totalWishes }})</span>
        </button>
      </div>

      <!-- TAB 1: GENERATOR TAUTAN WHATSAPP -->
      <div v-if="activeTab === 'generator'" class="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8">
        <div class="lg:col-span-6 space-y-5">
          <div class="bg-white rounded-3xl border border-[#d6e2f5] p-5 sm:p-7 shadow-xs">
            <div class="flex items-center gap-3 mb-5">
              <div
                class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center text-lg flex-shrink-0">
                <i class="fa-brands fa-whatsapp"></i>
              </div>
              <div>
                <h3 class="text-lg sm:text-xl font-bold text-[#0d1b2a] leading-snug">
                  Generator Tautan Undangan
                </h3>
                <p class="text-xs text-[#4a6487]">
                  Buat tautan personal dan pesan undangan WhatsApp untuk tamu undangan Anda.
                </p>
              </div>
            </div>

            <div class="space-y-4">
              <div>
                <label class="block text-xs sm:text-sm font-semibold text-[#1b2d45] mb-1.5">
                  Nama Tamu / Penerima
                </label>
                <input v-model="guestInput" type="text"
                  class="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-[#c0d4f5] text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 bg-[#f0f4fb] transition-all"
                  placeholder="Contoh: Budi Santoso atau Keluarga Besar H. Mansyur" />
                <span class="text-[11px] sm:text-xs text-[#6b86a8] mt-1.5 block leading-normal">
                  *Ketik nama tamu undangan. Tautan web otomatis menyesuaikan dengan format nama tamu.
                </span>
              </div>

              <div>
                <label class="block text-xs sm:text-sm font-semibold text-[#1b2d45] mb-1.5">
                  Nomor WhatsApp Tujuan (Opsional)
                </label>
                <input v-model="phoneInput" type="tel"
                  class="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-[#c0d4f5] text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 bg-[#f0f4fb] transition-all"
                  placeholder="Contoh: 08123456789 atau biarkan kosong" />
                <span class="text-[11px] sm:text-xs text-[#6b86a8] mt-1 block leading-normal">
                  *Bila dikosongkan, Anda dapat memilih kontak langsung di aplikasi WhatsApp.
                </span>
              </div>

              <div class="p-3.5 sm:p-4 rounded-2xl bg-[#f0f4fb] border border-[#e2dcd2]">
                <span class="text-xs font-semibold text-[#2c4163] uppercase tracking-wider block mb-1.5">
                  Tautan Undangan Personal:
                </span>
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <span
                    class="font-mono text-xs sm:text-sm text-emerald-800 break-all font-semibold select-all bg-white px-3 py-1.5 rounded-lg border border-[#c0d4f5]">
                    {{ generatedLink }}
                  </span>
                  <button type="button"
                    class="px-3 py-1.5 rounded-xl bg-white border border-[#b3c8f0] hover:border-blue-500 text-[#1b2d45] text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex-shrink-0 flex items-center justify-center gap-1.5 shadow-2xs self-end sm:self-auto"
                    @click="copyLinkOnly" title="Salin tautan saja">
                    <i class="fa-regular fa-copy text-blue-600"></i>
                    <span>Salin Link</span>
                  </button>
                </div>
              </div>

              <div class="space-y-2.5 pt-2">
                <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer"
                  class="w-full py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all active:scale-[0.99]"
                  @click="saveToRecentGuests">
                  <i class="fa-brands fa-whatsapp text-lg"></i>
                  <span>Buka & Kirim ke WhatsApp</span>
                </a>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button type="button"
                    class="w-full py-2.5 px-3 rounded-xl bg-white border border-[#b3c8f0] hover:border-blue-500 text-[#1b2d45] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs"
                    @click="copyMessage">
                    <i class="fa-regular fa-copy text-blue-600"></i>
                    <span>Salin Teks Pesan</span>
                  </button>

                  <button type="button"
                    class="w-full py-2.5 px-3 rounded-xl bg-white border border-[#b3c8f0] hover:border-blue-500 text-[#1b2d45] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs"
                    @click="saveToRecentGuestsManual">
                    <i class="fa-solid fa-bookmark text-emerald-600"></i>
                    <span>Simpan ke Riwayat</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-6 space-y-5">
          <!-- Card Pratinjau Link Card WhatsApp -->
          <div class="bg-white rounded-3xl border border-[#d6e2f5] p-5 sm:p-7 shadow-xs">
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs sm:text-sm font-bold text-[#1b2d45] uppercase tracking-wider">
                Pratinjau Thumbnail WhatsApp
              </span>
              <span
                class="text-[11px] text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200 font-semibold">
                Open Graph Card
              </span>
            </div>

            <!-- Mockup Bubble Chat WhatsApp -->
            <div class="p-3 sm:p-4 rounded-2xl bg-[#efeae2] border border-[#d1d7db]">
              <div class="max-w-xs sm:max-w-sm bg-white rounded-2xl shadow-sm overflow-hidden border border-[#e9edef]">
                <!-- SVG Vektor Pasangan Pengantin -->
                <div class="relative bg-gradient-to-b from-[#0A2351] via-[#0d3068] to-[#173f80] overflow-hidden flex items-end justify-center" style="min-height:150px;">
                  <svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg" class="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
                    <defs>
                      <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stop-color="#fffde7" stop-opacity="0.9"/>
                        <stop offset="100%" stop-color="#fffde7" stop-opacity="0"/>
                      </radialGradient>
                      <radialGradient id="bgGrad" cx="50%" cy="0%" r="100%">
                        <stop offset="0%" stop-color="#1a3f7a"/>
                        <stop offset="100%" stop-color="#0A2351"/>
                      </radialGradient>
                    </defs>
                    <rect width="380" height="200" fill="url(#bgGrad)"/>
                    <!-- Bulan -->
                    <circle cx="300" cy="38" r="22" fill="#fffde7" opacity="0.9"/>
                    <circle cx="312" cy="30" r="18" fill="#1a3f7a"/>
                    <ellipse cx="300" cy="38" rx="36" ry="36" fill="url(#moonGlow)" opacity="0.25"/>
                    <!-- Bintang -->
                    <circle cx="40" cy="20" r="1.5" fill="white" opacity="0.8"/>
                    <circle cx="80" cy="12" r="1" fill="white" opacity="0.6"/>
                    <circle cx="140" cy="25" r="1.5" fill="white" opacity="0.9"/>
                    <circle cx="200" cy="10" r="1" fill="white" opacity="0.7"/>
                    <circle cx="240" cy="30" r="1.2" fill="white" opacity="0.5"/>
                    <circle cx="60" cy="45" r="1" fill="white" opacity="0.6"/>
                    <circle cx="110" cy="8" r="1.3" fill="white" opacity="0.8"/>
                    <circle cx="350" cy="18" r="1.5" fill="white" opacity="0.7"/>
                    <circle cx="20" cy="55" r="1" fill="white" opacity="0.5"/>
                    <circle cx="168" cy="15" r="1" fill="white" opacity="0.6"/>
                    <!-- Awan tipis -->
                    <ellipse cx="60" cy="55" rx="38" ry="10" fill="white" opacity="0.05"/>
                    <ellipse cx="320" cy="70" rx="30" ry="8" fill="white" opacity="0.04"/>
                    <!-- Tanah -->
                    <ellipse cx="190" cy="200" rx="220" ry="55" fill="#0d2a0d" opacity="0.6"/>
                    <ellipse cx="190" cy="198" rx="210" ry="48" fill="#112e11" opacity="0.5"/>
                    <!-- Pohon kiri -->
                    <rect x="18" y="110" width="7" height="50" rx="3" fill="#5a3a1a"/>
                    <ellipse cx="21" cy="105" rx="18" ry="22" fill="#1a4a1a"/>
                    <ellipse cx="14" cy="118" rx="12" ry="16" fill="#1e5a1e"/>
                    <ellipse cx="28" cy="118" rx="12" ry="16" fill="#1e5a1e"/>
                    <!-- Pohon kanan -->
                    <rect x="350" y="112" width="7" height="48" rx="3" fill="#5a3a1a"/>
                    <ellipse cx="353" cy="107" rx="17" ry="21" fill="#1a4a1a"/>
                    <ellipse cx="346" cy="120" rx="11" ry="15" fill="#1e5a1e"/>
                    <ellipse cx="360" cy="120" rx="11" ry="15" fill="#1e5a1e"/>
                    <!-- Lentera -->
                    <line x1="190" y1="25" x2="190" y2="90" stroke="#d4af37" stroke-width="1" opacity="0.5"/>
                    <rect x="183" y="88" width="14" height="18" rx="3" fill="#d4af37" opacity="0.6"/>
                    <ellipse cx="190" cy="88" rx="8" ry="3" fill="#d4af37" opacity="0.6"/>
                    <ellipse cx="190" cy="106" rx="7" ry="3" fill="#d4af37" opacity="0.5"/>
                    <ellipse cx="190" cy="97" rx="5" ry="5" fill="#fff8dc" opacity="0.5"/>
                    <!-- Pengantin Wanita -->
                    <ellipse cx="157" cy="190" rx="36" ry="12" fill="#1a3f7a" opacity="0.3"/>
                    <path d="M130 190 Q140 155 157 150 Q174 155 184 190 Z" fill="#f8f4ee"/>
                    <path d="M130 190 Q145 183 157 186 Q169 183 184 190" stroke="#e8dcc8" stroke-width="2" fill="none" opacity="0.6"/>
                    <path d="M147 148 Q157 143 167 148 L169 168 Q157 172 145 168 Z" fill="#f0ebe1"/>
                    <path d="M147 150 Q140 158 143 165" stroke="#f5c9a0" stroke-width="4" stroke-linecap="round" fill="none"/>
                    <path d="M167 152 Q174 158 176 163" stroke="#f5c9a0" stroke-width="4" stroke-linecap="round" fill="none"/>
                    <line x1="157" y1="143" x2="157" y2="148" stroke="#f5c9a0" stroke-width="4"/>
                    <circle cx="157" cy="138" r="10" fill="#f5c9a0"/>
                    <path d="M147 133 Q157 120 167 133 Q165 142 157 145 Q149 142 147 133 Z" fill="#f8f4ee"/>
                    <path d="M148 133 Q157 122 166 133" stroke="#e8dcc8" stroke-width="1.5" fill="none" opacity="0.7"/>
                    <circle cx="157" cy="132" r="3" fill="#ffb6c1"/>
                    <circle cx="154" cy="130" r="2" fill="#ff9aaa"/>
                    <circle cx="160" cy="130" r="2" fill="#ff9aaa"/>
                    <circle cx="155" cy="138" r="1" fill="#8b5e3c" opacity="0.6"/>
                    <circle cx="159" cy="138" r="1" fill="#8b5e3c" opacity="0.6"/>
                    <path d="M155 141 Q157 143 159 141" stroke="#c47a60" stroke-width="1" fill="none"/>
                    <ellipse cx="140" cy="167" rx="8" ry="6" fill="#2d6a2d" opacity="0.7"/>
                    <circle cx="138" cy="163" r="4" fill="#ff6b8a"/>
                    <circle cx="143" cy="162" r="3.5" fill="#ff8fab"/>
                    <circle cx="140" cy="167" r="3" fill="#ffb6c1"/>
                    <circle cx="136" cy="167" r="2.5" fill="#ff6b8a"/>
                    <!-- Pengantin Pria -->
                    <path d="M199 170 L196 190 L207 190 L210 170 Z" fill="#1a2a4a"/>
                    <path d="M210 170 L207 190 L218 190 L215 170 Z" fill="#1e2e50"/>
                    <path d="M196 148 Q207 143 218 148 L220 172 Q207 176 194 172 Z" fill="#1a2a4a"/>
                    <path d="M203 148 L207 143 L211 148 L209 158 L207 162 L205 158 Z" fill="white"/>
                    <path d="M205 155 L207 160 L209 155" fill="#b8151a" opacity="0.8"/>
                    <path d="M196 152 Q190 158 186 163" stroke="#1a2a4a" stroke-width="5" stroke-linecap="round" fill="none"/>
                    <path d="M186 163 Q183 167 183 169" stroke="#f5c9a0" stroke-width="4" stroke-linecap="round" fill="none"/>
                    <ellipse cx="181" cy="170" rx="5" ry="3.5" fill="#f5c9a0" opacity="0.9"/>
                    <ellipse cx="179" cy="170" rx="4" ry="3" fill="#f0c090"/>
                    <path d="M218 152 Q224 160 222 168" stroke="#1a2a4a" stroke-width="5" stroke-linecap="round" fill="none"/>
                    <line x1="207" y1="143" x2="207" y2="148" stroke="#f5c9a0" stroke-width="4"/>
                    <circle cx="207" cy="137" r="10" fill="#f5c9a0"/>
                    <path d="M197 132 Q207 126 217 132 Q216 136 207 137 Q198 136 197 132 Z" fill="#3d2b1a"/>
                    <circle cx="204" cy="137" r="1" fill="#4a3020" opacity="0.7"/>
                    <circle cx="210" cy="137" r="1" fill="#4a3020" opacity="0.7"/>
                    <path d="M204 140 Q207 142 210 140" stroke="#c47a60" stroke-width="1" fill="none"/>
                    <!-- Bayangan -->
                    <ellipse cx="182" cy="192" rx="25" ry="5" fill="#000" opacity="0.15"/>
                    <ellipse cx="207" cy="192" rx="22" ry="5" fill="#000" opacity="0.12"/>
                    <!-- Teks ornamen -->
                    <text x="190" y="16" text-anchor="middle" font-size="7" fill="#d4af37" opacity="0.7" font-family="serif" font-style="italic">✦ The Wedding of ✦</text>
                    <text x="190" y="79" text-anchor="middle" font-size="8.5" fill="#d4af37" opacity="0.85" font-family="serif" font-weight="bold">Urip &amp; Riva</text>
                    <text x="190" y="88" text-anchor="middle" font-size="5.5" fill="#fffde7" opacity="0.55" font-family="sans-serif">29 Oktober 2026</text>
                    <!-- Kuntum bunga -->
                    <circle cx="100" cy="155" r="3" fill="#ffb6c1" opacity="0.4"/>
                    <circle cx="270" cy="148" r="2.5" fill="#ffb6c1" opacity="0.35"/>
                    <circle cx="250" cy="165" r="2" fill="#ffb6c1" opacity="0.3"/>
                    <circle cx="120" cy="170" r="2" fill="#ffb6c1" opacity="0.3"/>
                  </svg>
                </div>
                <!-- Info teks link preview -->
                <div class="p-3 bg-[#f0f2f5]">
                  <p class="font-bold text-xs sm:text-sm text-[#111b21] line-clamp-1">The Wedding of Urip &amp; Riva</p>
                  <p class="text-[11px] sm:text-xs text-[#667781] line-clamp-2 mt-0.5 leading-snug">Undangan Pernikahan Muhammad Urip &amp; Riva Maghviroh - Kamis, 29 Oktober 2026</p>
                  <p class="text-[10px] text-[#8696a0] mt-1 flex items-center gap-1">
                    <i class="fa-solid fa-link text-[9px]"></i> thewedding.urip-riva.my.id
                  </p>
                </div>
              </div>
            </div>

            <!-- Tip Jeda Kirim -->
            <div class="mt-3.5 p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed">
              <i class="fa-solid fa-lightbulb text-amber-600 mt-0.5 flex-shrink-0"></i>
              <span><strong>Tips WhatsApp:</strong> Saat aplikasi WhatsApp terbuka, tunggu <strong>1–2 detik</strong> hingga kartu thumbnail foto di atas muncul sebelum menekan tombol Kirim.</span>
            </div>
          </div>

          <!-- Card Pratinjau Teks WhatsApp -->
          <div class="bg-white rounded-3xl border border-[#d6e2f5] p-5 sm:p-7 shadow-xs">
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs sm:text-sm font-bold text-[#1b2d45] uppercase tracking-wider">
                Pratinjau Pesan WhatsApp
              </span>
              <span
                class="text-[11px] text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 font-semibold">
                Format Islami Santun
              </span>
            </div>

            <div
              class="p-4 rounded-2xl bg-[#fbfbfa] border border-[#e2dcd2] text-xs sm:text-sm text-[#1b2d45] whitespace-pre-line leading-relaxed max-h-80 overflow-y-auto select-all shadow-inner font-sans">
              {{ formattedMessage }}
            </div>
          </div>

          <!-- Card Riwayat Tamu -->
          <div class="bg-white rounded-3xl border border-[#d6e2f5] p-5 sm:p-7 shadow-xs">
            <div class="flex items-center justify-between mb-4">
              <h4 class="text-xs sm:text-sm font-bold text-[#1b2d45] uppercase tracking-wider">
                Riwayat Tamu Dibuat ({{ recentGuests.length }})
              </h4>
              <button v-if="recentGuests.length > 0" type="button"
                class="text-xs text-rose-600 hover:text-rose-700 font-semibold cursor-pointer"
                @click="clearRecentGuests">
                Hapus Semua
              </button>
            </div>

            <div v-if="recentGuests.length === 0" class="text-center py-6 text-[#8ca5c0] text-xs">
              Belum ada riwayat pembuatan link. Masukkan nama tamu di formulir untuk mulai.
            </div>

            <div v-else class="space-y-2.5 max-h-64 overflow-y-auto pr-1">
              <div v-for="(item, idx) in recentGuests" :key="idx"
                class="flex items-center justify-between p-3 sm:p-3.5 rounded-xl bg-[#f0f4fb] border border-[#d6e2f5] text-xs gap-2">
                <div class="min-w-0 flex-1">
                  <p class="font-bold text-[#0d1b2a] text-xs sm:text-sm truncate">{{ item.name }}</p>
                  <p class="text-[11px] text-[#6b86a8] truncate mt-0.5">{{ item.url }}</p>
                </div>
                <div class="flex items-center gap-1.5 flex-shrink-0">
                  <a :href="item.whatsappUrl" target="_blank" rel="noopener noreferrer"
                    class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors flex items-center justify-center"
                    title="Kirim ke WhatsApp">
                    <i class="fa-brands fa-whatsapp text-sm"></i>
                  </a>
                  <button type="button"
                    class="w-8 h-8 rounded-lg bg-white text-[#2c4163] hover:text-blue-700 border border-[#b3c8f0] transition-colors cursor-pointer flex items-center justify-center"
                    @click="copyCustomLink(item.url)" title="Salin Link">
                    <i class="fa-regular fa-copy text-xs"></i>
                  </button>
                  <button type="button"
                    class="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 transition-colors cursor-pointer flex items-center justify-center"
                    @click="removeRecentGuest(idx)" title="Hapus dari riwayat">
                    <i class="fa-solid fa-xmark text-xs"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 2: MODERASI UCAPAN TAMU -->
      <div v-if="activeTab === 'wishes'" class="space-y-5 sm:space-y-6">
        <!-- Statistik Kehadiran -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div class="bg-white p-4 sm:p-5 rounded-2xl border border-[#d6e2f5] shadow-xs">
            <span class="text-xs font-bold text-[#6b86a8] uppercase tracking-wider block">Total Ucapan</span>
            <span class="text-2xl sm:text-3xl font-extrabold text-[#0d1b2a] mt-1 block tracking-tight">{{ stats.total }}</span>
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

        <!-- Filter & Search Controls -->
        <div
          class="bg-white rounded-3xl border border-[#d6e2f5] p-4 sm:p-6 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div class="relative w-full sm:w-80">
            <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8ca5c0] text-xs"></i>
            <input v-model="searchQuery" type="text"
              class="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#c0d4f5] text-xs sm:text-sm focus:outline-none focus:border-blue-500 bg-[#f0f4fb] transition-all"
              placeholder="Cari nama tamu atau isi doa..." />
          </div>

          <div class="flex items-center gap-2.5 w-full sm:w-auto">
            <div class="flex items-center gap-2 flex-1 sm:flex-initial">
              <label for="select-admin-filter" class="text-xs font-bold text-[#2c4163] hidden sm:inline">Filter:</label>
              <select id="select-admin-filter" v-model="attendanceFilter"
                class="w-full sm:w-auto px-3.5 py-2.5 rounded-xl border border-[#c0d4f5] text-xs sm:text-sm bg-[#f0f4fb] focus:outline-none focus:border-blue-500 font-medium text-[#1b2d45]">
                <option value="all">Semua Status</option>
                <option value="hadir">✅ Hadir</option>
                <option value="masih_ragu">🤔 Masih Ragu</option>
                <option value="tidak_hadir">❌ Tidak Hadir</option>
              </select>
            </div>

            <button type="button"
              class="px-3.5 py-2.5 rounded-xl border border-[#b3c8f0] hover:border-blue-500 text-[#1b2d45] text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 bg-white cursor-pointer flex-shrink-0 shadow-2xs"
              @click="loadAllWishes" :disabled="isLoadingWishes">
              <i :class="['fa-solid fa-arrows-rotate text-xs text-blue-600', { 'fa-spin': isLoadingWishes }]"></i>
              <span class="hidden sm:inline">Segarkan</span>
            </button>
          </div>
        </div>

        <!-- Daftar Ucapan -->
        <div class="bg-white rounded-3xl border border-[#d6e2f5] p-5 sm:p-7 shadow-xs">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-5">
            <h3 class="text-lg sm:text-xl font-bold text-[#0d1b2a] leading-snug">
              Daftar Ucapan Tamu ({{ filteredWishes.length }})
            </h3>
            <span class="text-xs text-[#6b86a8]">
              Menampilkan ucapan yang tersimpan di database
            </span>
          </div>

          <div v-if="isLoadingWishes" class="text-center py-12 text-[#8ca5c0]">
            <i class="fa-solid fa-circle-notch fa-spin text-2xl text-blue-600"></i>
            <p class="text-xs sm:text-sm mt-2 font-medium">Memuat data ucapan...</p>
          </div>

          <div v-else-if="filteredWishes.length === 0"
            class="text-center py-12 text-[#8ca5c0] bg-[#f0f4fb] rounded-2xl border border-dashed border-[#c0d4f5]">
            <i class="fa-regular fa-comments text-3xl mb-2"></i>
            <p class="text-xs sm:text-sm font-medium">Tidak ada ucapan yang sesuai dengan pencarian atau filter.</p>
          </div>

          <div v-else class="space-y-3.5">
            <div v-for="wish in filteredWishes" :key="wish.id"
              class="p-4 sm:p-5 rounded-2xl bg-[#f0f4fb] border border-[#d6e2f5] hover:border-blue-300 transition-all flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
              <div class="flex items-start gap-3 sm:gap-3.5 min-w-0 flex-1">
                <div
                  class="w-10 h-10 rounded-xl bg-white border border-[#c0d4f5] text-blue-700 font-bold text-xs flex items-center justify-center flex-shrink-0 shadow-xs">
                  {{ getInitials(wish.name) }}
                </div>

                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-center gap-2 mb-1.5">
                    <h4 class="text-xs sm:text-sm font-bold text-[#0d1b2a]">{{ wish.name }}</h4>
                    <span
                      :class="['px-2.5 py-0.5 rounded-full text-[11px] font-semibold', getBadgeClass(wish.attendance)]">
                      {{ formatAttendance(wish.attendance) }}
                    </span>
                    <span class="text-[11px] text-[#6b86a8] flex items-center gap-1 font-medium">
                      <i class="fa-regular fa-clock text-[10px]"></i>
                      {{ wish.created_at }} WIB
                    </span>
                    <span
                      class="text-[11px] text-rose-600 font-semibold flex items-center gap-1 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100">
                      <i class="fa-solid fa-heart text-[10px]"></i>
                      {{ wish.likes || 0 }} Suka
                    </span>
                  </div>

                  <p
                    class="text-xs sm:text-sm text-[#1b2d45] leading-relaxed break-words bg-white p-3.5 rounded-xl border border-[#d6e2f5] mt-2 font-sans shadow-2xs">
                    {{ wish.message }}
                  </p>
                </div>
              </div>

              <div
                class="flex items-center justify-end sm:justify-start flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#ece6db]">
                <button type="button"
                  class="px-3.5 py-1.5 rounded-xl bg-white hover:bg-rose-600 text-rose-600 hover:text-white border border-rose-200 hover:border-rose-600 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  @click="openDeleteConfirm(wish)">
                  <i class="fa-regular fa-trash-can text-xs"></i>
                  <span>Hapus</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- ===== MODAL KONFIRMASI HAPUS UCAPAN ===== -->
    <div v-if="wishToDelete"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div class="bg-white rounded-3xl border border-[#d6e2f5] p-6 sm:p-7 max-w-sm w-full shadow-2xl text-center">
        <div
          class="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center mx-auto mb-3 text-xl">
          <i class="fa-solid fa-triangle-exclamation"></i>
        </div>

        <h4 class="text-xl sm:text-2xl font-bold text-[#0d1b2a] mb-2">
          Hapus Ucapan?
        </h4>

        <p class="text-xs sm:text-sm text-[#4a6487] mb-5 leading-relaxed">
          Apakah Anda yakin ingin menghapus ucapan dari <strong class="text-[#0d1b2a]">{{ wishToDelete.name }}</strong>?
          <br>
          <span class="text-rose-600 text-xs block mt-1 font-medium">*Ucapan yang dihapus tidak dapat dipulihkan kembali.</span>
        </p>

        <div class="grid grid-cols-2 gap-3">
          <button type="button"
            class="py-2.5 px-4 rounded-xl bg-[#f0f4fb] border border-[#b3c8f0] hover:bg-white text-[#2c4163] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            :disabled="isDeleting" @click="wishToDelete = null">
            Batal
          </button>

          <button type="button"
            class="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-sm flex items-center justify-center"
            :disabled="isDeleting" @click="confirmDeleteWish">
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

// --- Autentikasi Admin ---
const isAuthenticated = ref(false)
const passwordInput = ref('')
const showPassword = ref(false)
const loginError = ref('')
const isLoggingIn = ref(false)

// --- Navigasi Tab ('generator' atau 'wishes') ---
const activeTab = ref('generator')
const toastMessage = ref('')

const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 3000)
}

onMounted(() => {
  const savedAuth = sessionStorage.getItem('rz_admin_session') || localStorage.getItem('rz_admin_session')
  if (savedAuth === '150124') {
    isAuthenticated.value = true
    loadAllWishes()
    loadRecentGuests()
  }
})

const handleLogin = async () => {
  if (!passwordInput.value.trim()) return
  loginError.value = ''
  isLoggingIn.value = true

  try {
    const res = await wishesApi.verifyAdmin(passwordInput.value.trim())
    if (res.data && res.data.success) {
      isAuthenticated.value = true
      sessionStorage.setItem('rz_admin_session', '150124')
      localStorage.setItem('rz_admin_session', '150124')
      passwordInput.value = ''
      showToast('Berhasil masuk ke panel pengantin!')
      loadAllWishes()
      loadRecentGuests()
    } else {
      loginError.value = res.data?.error || 'Kata sandi admin salah. Silakan coba kembali.'
    }
  } catch (err) {
    if (err.response && err.response.data && err.response.data.error) {
      loginError.value = err.response.data.error
    } else if (err.response && err.response.status === 401) {
      loginError.value = 'Kata sandi admin salah. Silakan coba kembali.'
    } else {
      loginError.value = 'Gagal terhubung ke server backend. Silakan periksa koneksi dan coba kembali.'
    }
  } finally {
    isLoggingIn.value = false
  }
}

const handleLogout = () => {
  isAuthenticated.value = false
  sessionStorage.removeItem('rz_admin_session')
  localStorage.removeItem('rz_admin_session')
  showToast('Anda telah keluar dari panel admin.')
}

// --- Generator WhatsApp Tab ---
const guestInput = ref('')
const phoneInput = ref('')
const recentGuests = ref([])

const loadRecentGuests = () => {
  try {
    const saved = localStorage.getItem('urip_recent_guests') || localStorage.getItem('rz_recent_guests')
    if (saved) {
      recentGuests.value = JSON.parse(saved)
    }
  } catch (err) {
    console.warn('Could not load recent guests:', err)
  }
}

const saveRecentGuestsToStorage = () => {
  try {
    localStorage.setItem('urip_recent_guests', JSON.stringify(recentGuests.value))
    localStorage.setItem('rz_recent_guests', JSON.stringify(recentGuests.value))
  } catch (err) {
    console.warn('Could not save recent guests:', err)
  }
}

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
  return 'https://thewedding.urip-riva.my.id'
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

*Muhammad Urip & Riva Maghviroh*

Untuk informasi lengkap mengenai detail acara, denah lokasi & konfirmasi kehadiran, silakan buka tautan undangan digital berikut:
👉 ${generatedLink.value}

Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.

Wassalamu’alaikum Warahmatullahi Wabarakatuh.
Hormat kami yang berbahagia,
*Urip & Riva*`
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

  const existingIdx = recentGuests.value.findIndex(
    item => item.name.toLowerCase() === name.toLowerCase()
  )
  if (existingIdx !== -1) {
    recentGuests.value.splice(existingIdx, 1)
  }

  recentGuests.value.unshift({
    name,
    url: generatedLink.value,
    whatsappUrl: whatsappUrl.value,
    timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
  })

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

const removeRecentGuest = (idx) => {
  recentGuests.value.splice(idx, 1)
  saveRecentGuestsToStorage()
}

const clearRecentGuests = () => {
  recentGuests.value = []
  saveRecentGuestsToStorage()
  showToast('Riwayat tamu berhasil dibersihkan.')
}

// --- Moderasi Ucapan Tab ---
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
    const [wishesRes, countRes] = await Promise.all([
      wishesApi.getWishes(1, 200),
      wishesApi.getCounts()
    ])
    wishes.value = wishesRes.data.data || []
    totalWishes.value = wishesRes.data.total || 0
    stats.total = countRes.data.total || 0
    stats.attendance = countRes.data.attendance || { hadir: 0, tidak_hadir: 0, masih_ragu: 0 }
  } catch (err) {
    console.error('Error loading wishes for admin:', err)
  } finally {
    isLoadingWishes.value = false
  }
}

const filteredWishes = computed(() => {
  let list = wishes.value

  if (attendanceFilter.value !== 'all') {
    list = list.filter(w => w.attendance === attendanceFilter.value)
  }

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
  const idToDelete = wishToDelete.value.id

  try {
    await wishesApi.deleteWish(idToDelete, '150124')
    wishes.value = wishes.value.filter(w => w.id !== idToDelete)
    totalWishes.value = Math.max(0, totalWishes.value - 1)
    
    // Segarkan statistik
    const countRes = await wishesApi.getCounts()
    stats.total = countRes.data.total || 0
    stats.attendance = countRes.data.attendance || stats.attendance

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
