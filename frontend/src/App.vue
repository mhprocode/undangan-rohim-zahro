<template>
  <AdminPanel v-if="isAdminRoute" />
  <div v-else class="min-h-screen relative w-full bg-white font-body text-[#0A2351]">

    <!-- ===== SVG ORNAMENT LIBRARY (dipakai ulang lewat <use>) ===== -->
    <svg width="0" height="0" class="absolute" aria-hidden="true" focusable="false">
      <defs>
        <!-- Bunga 8 kelopak -->
        <symbol id="orn-flower" viewBox="0 0 100 100">
          <g fill="currentColor">
            <ellipse cx="50" cy="50" rx="8" ry="38" opacity=".4" />
            <ellipse cx="50" cy="50" rx="8" ry="38" opacity=".4" transform="rotate(45 50 50)" />
            <ellipse cx="50" cy="50" rx="8" ry="38" opacity=".4" transform="rotate(90 50 50)" />
            <ellipse cx="50" cy="50" rx="8" ry="38" opacity=".4" transform="rotate(135 50 50)" />
            <circle cx="50" cy="50" r="10" opacity=".9" />
          </g>
          <circle cx="50" cy="50" r="4" fill="#fff" />
        </symbol>
        <!-- Bintang berkilau 4 sudut -->
        <symbol id="orn-star" viewBox="0 0 24 24">
          <path fill="currentColor" d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z" />
        </symbol>
        <!-- Sudut bingkai -->
        <symbol id="orn-corner" viewBox="0 0 120 120">
          <g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round">
            <path d="M6 118V44C6 22 22 6 44 6h74" />
            <path d="M18 118V50c0-18 14-32 32-32h68" opacity=".45" />
            <path d="M6 62c16 0 26-10 26-26" opacity=".7" />
            <path d="M62 6c0 16 10 26 26 26" opacity=".7" />
          </g>
          <use href="#orn-flower" x="0" y="0" width="34" height="34" />
          <circle cx="6" cy="100" r="2.5" fill="currentColor" />
          <circle cx="100" cy="6" r="2.5" fill="currentColor" />
          <circle cx="6" cy="86" r="1.5" fill="currentColor" opacity=".6" />
          <circle cx="86" cy="6" r="1.5" fill="currentColor" opacity=".6" />
        </symbol>
        <!-- Pembatas dengan bunga di tengah -->
        <symbol id="orn-divider" viewBox="0 0 240 28">
          <g stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round">
            <path d="M6 14h86M148 14h86" />
            <path d="M92 14h6M142 14h6" opacity=".5" />
          </g>
          <circle cx="4" cy="14" r="2" fill="currentColor" />
          <circle cx="236" cy="14" r="2" fill="currentColor" />
          <path fill="currentColor" d="M100 14l4-4 4 4-4 4zM132 14l4-4 4 4-4 4z" />
          <use href="#orn-flower" x="106" y="0" width="28" height="28" />
        </symbol>
        <!-- Ranting daun -->
        <symbol id="orn-leaf" viewBox="0 0 60 160">
          <path d="M30 158C26 110 34 60 30 4" fill="none" stroke="currentColor" stroke-width="1.4"
            stroke-linecap="round" />
          <g fill="currentColor">
            <path d="M30 128C10 120 6 104 8 92C24 96 32 110 30 128Z" opacity=".55" />
            <path d="M30 104C50 96 54 80 52 68C36 72 28 86 30 104Z" opacity=".45" />
            <path d="M30 80C12 72 8 58 10 46C24 50 32 62 30 80Z" opacity=".55" />
            <path d="M30 56C48 48 52 34 50 22C36 26 28 38 30 56Z" opacity=".45" />
            <path d="M30 34C22 26 22 14 30 4C38 14 38 26 30 34Z" opacity=".7" />
          </g>
        </symbol>
        <!-- Busur/arch tipis -->
        <symbol id="orn-arch" viewBox="0 0 200 120">
          <g fill="none" stroke="currentColor" stroke-linecap="round">
            <path d="M10 118C10 50 50 8 100 8s90 42 90 110" stroke-width="1.4" />
            <path d="M24 118C24 58 58 22 100 22s76 36 76 96" stroke-width="1" opacity=".5" stroke-dasharray="2 6" />
          </g>
          <use href="#orn-flower" x="84" y="-8" width="32" height="32" />
        </symbol>
        <!-- Mandala Geometris Islami / Arabesque Rosette -->
        <symbol id="orn-mandala" viewBox="0 0 200 200">
          <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="100" cy="100" r="96" stroke-width="0.75" opacity=".25" />
            <circle cx="100" cy="100" r="92" stroke-width="1.2" opacity=".4" stroke-dasharray="2 4" />
            <circle cx="100" cy="100" r="86" stroke-width="0.75" opacity=".35" />
            <g stroke-width="1.2" opacity=".6">
              <path
                d="M100 8 C115 45 155 85 192 100 C155 115 115 155 100 192 C85 155 45 115 8 100 C45 85 85 45 100 8Z" />
              <path d="M100 8 C115 45 155 85 192 100 C155 115 115 155 100 192 C85 155 45 115 8 100 C45 85 85 45 100 8Z"
                transform="rotate(45 100 100)" />
            </g>
            <g stroke-width="1.1" opacity=".75">
              <rect x="52" y="52" width="96" height="96" rx="2" />
              <rect x="52" y="52" width="96" height="96" rx="2" transform="rotate(45 100 100)" />
            </g>
            <circle cx="100" cy="100" r="48" stroke-width="0.9" opacity=".5" />
            <circle cx="100" cy="100" r="32" stroke-width="0.8" opacity=".45" stroke-dasharray="2 3" />
            <g stroke-width="1" opacity=".7">
              <path d="M100 68 C110 82 110 118 100 132 C90 118 90 82 100 68Z" />
              <path d="M100 68 C110 82 110 118 100 132 C90 118 90 82 100 68Z" transform="rotate(45 100 100)" />
              <path d="M100 68 C110 82 110 118 100 132 C90 118 90 82 100 68Z" transform="rotate(90 100 100)" />
              <path d="M100 68 C110 82 110 118 100 132 C90 118 90 82 100 68Z" transform="rotate(135 100 100)" />
            </g>
            <circle cx="100" cy="100" r="14" stroke-width="1.2" fill="currentColor" fill-opacity=".15" />
            <circle cx="100" cy="100" r="5" fill="currentColor" fill-opacity=".7" />
          </g>
        </symbol>
      </defs>
    </svg>

    <!-- ===== COVER PAGE ===== -->
    <div v-if="!CoverPage_isClosed"
      :class="['fixed inset-0 z-50 flex justify-center overflow-y-auto bg-[radial-gradient(ellipse_at_top,#1F4FA8_0%,#0A2351_70%)] transition-all duration-1000 ease-out', { 'opacity-0 scale-105 pointer-events-none': CoverPage_isFading }]">

      <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <!-- Ornamen Mandala Vektor Islami di Latar Cover -->
        <svg
          class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34rem] h-[34rem] sm:w-[44rem] sm:h-[44rem] text-sky-200/20 animate-spin-slow">
          <use href="#orn-mandala" />
        </svg>
        <div class="absolute inset-0 bg-dots-light"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-[#0A2351] via-[#0A2351]/60 to-transparent"></div>
        <div class="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-sky-400/20 blur-3xl"></div>
        <div class="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-blue-300/20 blur-3xl"></div>

        <!-- bingkai ganda + sudut -->
        <div class="absolute inset-4 sm:inset-8 border border-sky-200/40 rounded-3xl"></div>
        <div class="absolute inset-6 sm:inset-10 border border-sky-200/20 rounded-2xl"></div>
        <svg class="absolute top-6 left-6 sm:top-10 sm:left-10 w-16 h-16 sm:w-24 sm:h-24 text-sky-200/70">
          <use href="#orn-corner" />
        </svg>
        <svg
          class="absolute top-6 right-6 sm:top-10 sm:right-10 w-16 h-16 sm:w-24 sm:h-24 text-sky-200/70 -scale-x-100">
          <use href="#orn-corner" />
        </svg>
        <svg
          class="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 w-16 h-16 sm:w-24 sm:h-24 text-sky-200/70 -scale-y-100">
          <use href="#orn-corner" />
        </svg>
        <svg
          class="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 w-16 h-16 sm:w-24 sm:h-24 text-sky-200/70 rotate-180">
          <use href="#orn-corner" />
        </svg>

        <!-- bintang berkelip -->
        <svg class="absolute top-[14%] left-[18%] w-4 h-4 text-white animate-twinkle">
          <use href="#orn-star" />
        </svg>
        <svg class="absolute top-[26%] right-[16%] w-3 h-3 text-sky-200 animate-twinkle [animation-delay:.8s]">
          <use href="#orn-star" />
        </svg>
        <svg class="absolute bottom-[22%] left-[14%] w-3 h-3 text-sky-200 animate-twinkle [animation-delay:1.4s]">
          <use href="#orn-star" />
        </svg>
        <svg class="absolute bottom-[14%] right-[22%] w-5 h-5 text-white animate-twinkle [animation-delay:.4s]">
          <use href="#orn-star" />
        </svg>
      </div>

      <!-- Kartu cover (lengkung) -->
      <div class="relative z-10 my-auto w-[86%] max-w-sm py-10 animate-fade-in">
        <div
          class="relative bg-white rounded-t-[10rem] rounded-b-3xl pt-24 pb-10 px-7 text-center shadow-[0_30px_80px_-20px_rgba(0,0,0,.6)]">
          <div class="absolute inset-2 rounded-t-[9.6rem] rounded-b-2xl border border-[#8DBBF2]/60 pointer-events-none">
          </div>
          <div class="absolute top-8 left-1/2 -translate-x-1/2 w-14 h-14 text-[#1F4FA8] animate-spin-slow">
            <svg class="w-full h-full">
              <use href="#orn-flower" />
            </svg>
          </div>

          <p class="font-body text-[11px] uppercase tracking-[0.35em] text-[#1F4FA8] font-medium mb-4">The Wedding Of
          </p>

          <h1 class="font-display text-5xl text-[#0A2351] font-semibold leading-none">
            Urip
            <span class="font-script text-5xl text-[#1F4FA8] block my-1">&</span>
            Riva
          </h1>

          <svg class="w-40 h-5 mx-auto mt-5 text-[#8DBBF2]">
            <use href="#orn-divider" />
          </svg>

          <p class="font-body text-sm text-[#475D85] mt-4 mb-6">Kamis, 29 Oktober 2026</p>

          <div class="mb-6 py-4 px-5 bg-[#EEF5FF] border border-[#DCEAFB] rounded-2xl">
            <p class="font-body text-[11px] text-[#5B7199] mb-1">Kepada Yth. Bapak/Ibu/Saudara/i:</p>
            <h3 class="font-display text-2xl text-[#0A2351] font-bold leading-tight">{{ CoverPage_guestName }}</h3>
          </div>

          <button id="btn-open-invitation" type="button"
            class="group w-full bg-gradient-to-r from-[#0A2351] to-[#1F4FA8] hover:from-[#1F4FA8] hover:to-[#3B82F6] text-white transition-all duration-500 text-xs py-4 px-6 rounded-full tracking-widest uppercase font-semibold shadow-lg shadow-blue-900/30"
            @click="CoverPage_handleOpen">
            <i class="fa-solid fa-envelope-open mr-2 group-hover:scale-110 transition-transform"></i>
            Buka Undangan
          </button>
        </div>
      </div>
    </div>

    <!-- ===== KONTEN UTAMA ===== -->
    <div class="flex flex-col md:flex-row min-h-screen w-full transition-opacity duration-1000 ease-out"
      :class="isOpened ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'">

      <!-- ASIDE (Desktop) -->
      <aside
        class="hidden md:flex sticky top-0 h-screen w-7/12 items-center justify-center bg-[#0A2351] overflow-hidden"
        aria-label="Informasi Mempelai">
        <!-- Ornamen Mandala Vektor di Latar Samping Desktop -->
        <svg class="absolute -right-24 top-1/2 -translate-y-1/2 w-[46rem] h-[46rem] text-sky-200/15 animate-spin-slow">
          <use href="#orn-mandala" />
        </svg>
        <div class="absolute inset-0 bg-gradient-to-r from-[#0A2351] via-[#0A2351]/85 to-[#1F4FA8]/40"></div>
        <div class="absolute inset-0 bg-dots-light"></div>

        <div
          class="absolute -left-32 top-1/2 -translate-y-1/2 w-[34rem] h-[34rem] rounded-full border border-sky-200/20">
        </div>
        <div
          class="absolute -left-20 top-1/2 -translate-y-1/2 w-[28rem] h-[28rem] rounded-full border border-dashed border-sky-200/20 animate-spin-slow">
        </div>
        <svg class="absolute top-8 left-8 w-28 h-28 text-sky-200/50">
          <use href="#orn-corner" />
        </svg>
        <svg class="absolute bottom-8 right-8 w-28 h-28 text-sky-200/50 rotate-180">
          <use href="#orn-corner" />
        </svg>
        <svg class="absolute top-[18%] right-[14%] w-5 h-5 text-white animate-twinkle">
          <use href="#orn-star" />
        </svg>
        <svg class="absolute bottom-[26%] right-[30%] w-3 h-3 text-sky-200 animate-twinkle [animation-delay:1s]">
          <use href="#orn-star" />
        </svg>

        <div class="relative z-10 text-left p-16 max-w-2xl w-full">
          <svg v-reveal:fade-down="{ delay: 100 }" class="w-14 h-14 text-sky-200 mb-6">
            <use href="#orn-flower" />
          </svg>
          <p v-reveal:fade-down="{ delay: 200 }"
            class="font-body text-sm uppercase tracking-[0.5em] text-sky-200 font-medium mb-4">The Wedding Of</p>
          <h2 v-reveal:zoom="{ delay: 400 }" class="font-display text-8xl text-white font-semibold leading-none mb-6">
            Urip <br>
            <span class="font-script text-7xl text-sky-300 inline-block my-2">&</span> <br>
            Riva
          </h2>
          <p v-reveal:fade-up="{ delay: 600 }"
            class="font-body text-base tracking-[0.2em] text-sky-100/80 mt-8 border-l-2 border-sky-300 pl-4">
            Kamis, 29 Oktober 2026 <br>
            Probolinggo, Jawa Timur
          </p>
        </div>
      </aside>

      <!-- MAIN SCROLLABLE -->
      <main
        class="w-full md:w-5/12 min-h-screen bg-white md:shadow-[0_0_60px_rgba(10,35,81,.35)] relative z-20 overflow-x-hidden">

        <!-- Section: Home -->
        <section id="home"
          class="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden bg-gradient-to-b from-white via-[#EEF5FF] to-[#DCEAFB]">
          <div class="absolute inset-0 z-0 pointer-events-none">
            <!-- Ornamen Mandala Vektor Halus sebagai Watermark -->
            <svg
              class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34rem] h-[34rem] text-[#1F4FA8]/[0.06]">
              <use href="#orn-mandala" />
            </svg>
            <div class="absolute inset-0 bg-dots"></div>
            <div class="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-sky-300/30 blur-3xl"></div>
            <div class="absolute bottom-10 -left-20 w-64 h-64 rounded-full bg-blue-300/30 blur-3xl"></div>
          </div>
          <svg class="absolute top-4 left-4 w-20 h-20 text-[#8DBBF2]">
            <use href="#orn-corner" />
          </svg>
          <svg class="absolute top-4 right-4 w-20 h-20 text-[#8DBBF2] -scale-x-100">
            <use href="#orn-corner" />
          </svg>
          <svg class="absolute bottom-16 left-0 h-36 w-14 text-[#8DBBF2]/70">
            <use href="#orn-leaf" />
          </svg>
          <svg class="absolute bottom-16 right-0 h-36 w-14 text-[#8DBBF2]/70 -scale-x-100">
            <use href="#orn-leaf" />
          </svg>
          <svg class="absolute top-[22%] left-[12%] w-3 h-3 text-[#1F4FA8] animate-twinkle">
            <use href="#orn-star" />
          </svg>
          <svg class="absolute top-[36%] right-[10%] w-4 h-4 text-[#3B82F6] animate-twinkle [animation-delay:1s]">
            <use href="#orn-star" />
          </svg>
          <svg class="absolute bottom-[30%] left-[9%] w-4 h-4 text-[#3B82F6] animate-twinkle [animation-delay:.5s]">
            <use href="#orn-star" />
          </svg>

          <div class="relative z-10 flex flex-col items-center max-w-md w-full mt-6">
            <span v-reveal:fade-down="{ delay: 100 }"
              class="font-body text-xs uppercase tracking-[0.4em] text-[#1F4FA8] font-medium mb-8">The Wedding Of</span>

            <!-- Frame Arch Pengantin Vektor -->
            <div v-reveal:zoom="{ delay: 250 }" class="relative w-56 h-72 mb-10 group">
              <svg class="absolute -top-8 left-1/2 -translate-x-1/2 w-56 h-32 text-[#1F4FA8]">
                <use href="#orn-arch" />
              </svg>
              <div class="absolute inset-[-10px] border border-[#8DBBF2] rounded-t-full rounded-b-3xl"></div>
              <div class="absolute inset-[-4px] border-2 border-[#1F4FA8] rounded-t-full rounded-b-3xl"></div>

              <!-- Karya Seni Vektor Pengantin & Cincin Suci -->
              <div
                class="relative w-full h-full rounded-t-full rounded-b-3xl overflow-hidden bg-gradient-to-b from-[#0A2351] via-[#163870] to-[#0A2351] shadow-2xl shadow-blue-900/40 border border-sky-300/40 flex flex-col items-center justify-between p-3.5 group-hover:scale-[1.02] transition-transform duration-700">
                <svg viewBox="0 0 200 260" class="w-full h-full" fill="none">
                  <!-- Cahaya Aura Latar -->
                  <circle cx="100" cy="115" r="70" fill="#3B82F6" fill-opacity="0.18" />

                  <!-- Bulan Sabit & Bintang Angkasa -->
                  <path
                    d="M100 24 C104 24 107 22 108 19 C104 20 99 18 99 13 C99 11 100 9 101 8 C95 9 91 14 91 20 C91 26 95 30 100 24Z"
                    fill="#FDE047" opacity="0.9" />
                  <circle cx="115" cy="22" r="1.5" fill="#FFFFFF" />
                  <circle cx="85" cy="24" r="1.5" fill="#FFFFFF" />
                  <circle cx="70" cy="40" r="1" fill="#BAE6FD" />
                  <circle cx="130" cy="40" r="1" fill="#BAE6FD" />
                  <circle cx="60" cy="65" r="1.2" fill="#FFFFFF" opacity="0.8" />
                  <circle cx="140" cy="65" r="1.2" fill="#FFFFFF" opacity="0.8" />

                  <!-- Garis Kubah / Mihrab Halus -->
                  <path d="M25 240 V100 C25 55 60 28 100 28 C140 28 175 55 175 100 V240" stroke="#7DD3FC"
                    stroke-width="1.2" opacity="0.4" stroke-dasharray="2 4" />
                  <path d="M35 240 V105 C35 65 65 42 100 42 C135 42 165 65 165 105 V240" stroke="#FDE047"
                    stroke-width="0.8" opacity="0.4" />

                  <!-- Cincin Pengantin Berpadu di Puncak -->
                  <g transform="translate(100, 56) scale(0.85)">
                    <circle cx="-6" cy="0" r="8" stroke="#F59E0B" stroke-width="2.2" fill="none" />
                    <circle cx="6" cy="0" r="8" stroke="#FDE047" stroke-width="2.2" fill="none" />
                    <path d="M-6 -8 L-4 -12 L-6 -14 L-8 -12 Z" fill="#FFFFFF" />
                    <circle cx="0" cy="-3" r="1" fill="#FFFFFF" />
                  </g>

                  <!-- Siluet Pengantin Pria (Kiri) -->
                  <g class="transition-transform duration-500 group-hover:-translate-x-0.5">
                    <!-- Songkok / Peci -->
                    <path d="M68 96 H82 V106 H68 Z" fill="#030b18" />
                    <line x1="68" y1="106" x2="82" y2="106" stroke="#F59E0B" stroke-width="1" />
                    <!-- Kepala & Leher -->
                    <ellipse cx="75" cy="112" rx="7.5" ry="8.5" fill="#FCE7D6" />
                    <rect x="73" y="119" width="5" height="5" fill="#FCE7D6" />
                    <!-- Kemeja & Dasi -->
                    <polygon points="73,123 77,123 78,132 75,135 72,132" fill="#FFFFFF" />
                    <polygon points="74,124 76,124 76,133 75,135 74,133" fill="#1F4FA8" />
                    <!-- Jas Pengantin -->
                    <path d="M57 132 C57 124 64 122 72 123 L75 136 L78 123 C84 122 88 125 90 132 L92 210 H54 Z"
                      fill="#0A1E3F" />
                    <!-- Kerah Jas -->
                    <path d="M63 125 L73 138 L72 155 L60 135 Z" fill="#163870" />
                    <!-- Boutonniere -->
                    <circle cx="64" cy="138" r="2.2" fill="#FFFFFF" />
                    <circle cx="66" cy="137" r="1.5" fill="#F59E0B" />
                    <path d="M63 140 Q61 143 62 146" stroke="#4ADE80" stroke-width="1" fill="none" />
                  </g>

                  <!-- Siluet Pengantin Wanita (Kanan) -->
                  <g class="transition-transform duration-500 group-hover:translate-x-0.5">
                    <!-- Selendang / Veil Transparan -->
                    <path d="M125 102 C140 106 148 125 147 165 C146 195 138 215 134 220 C128 200 128 170 128 140 Z"
                      fill="#FFFFFF" fill-opacity="0.35" />
                    <path d="M125 102 C115 100 110 115 110 140 C110 170 112 200 110 220" stroke="#FFFFFF"
                      stroke-width="0.8" stroke-dasharray="1.5 2" opacity="0.6" />

                    <!-- Hijab Syar'i -->
                    <path
                      d="M117 99 C125 99 133 105 132 118 C131 128 128 135 134 148 C138 158 138 175 136 210 H106 C105 180 104 158 108 145 C113 133 110 126 111 118 C111 106 113 99 117 99 Z"
                      fill="#F8FAFC" />

                    <!-- Tiara Emas -->
                    <path d="M119 100 L122 96 L124 100 L126 95 L128 100" stroke="#F59E0B" stroke-width="1.2"
                      fill="none" />
                    <circle cx="124" cy="95" r="1.2" fill="#FFFFFF" />

                    <!-- Wajah Siluet -->
                    <ellipse cx="120" cy="113" rx="6.5" ry="7.5" fill="#FCE7D6" />

                    <!-- Gaun & Buket Bunga -->
                    <path
                      d="M112 126 C116 135 125 135 129 126 C135 136 136 150 134 165 C128 168 116 168 110 165 C109 150 110 136 112 126 Z"
                      fill="#E2E8F0" />
                    <g transform="translate(108, 155)">
                      <circle cx="0" cy="0" r="4.5" fill="#F43F5E" />
                      <circle cx="4" cy="-3" r="3.8" fill="#FDA4AF" />
                      <circle cx="-3" cy="-3" r="3.5" fill="#FFFFFF" />
                      <circle cx="1" cy="-6" r="3" fill="#FECDD3" />
                      <path d="M-5 2 Q0 7 6 5" stroke="#4ADE80" stroke-width="1.5" fill="none" />
                      <path d="M0 4 L-2 12 M2 4 L3 12" stroke="#38BDF8" stroke-width="1.2" />
                    </g>
                  </g>

                  <!-- Pita Monogram Urip & Riva -->
                  <g transform="translate(100, 222)">
                    <rect x="-65" y="-12" width="130" height="24" rx="12" fill="#0A2351" stroke="#BAE6FD"
                      stroke-width="1.2" />
                    <text x="0" y="4" text-anchor="middle" fill="#FFFFFF" font-family="'Cormorant Garamond', serif"
                      font-size="12" font-weight="700" letter-spacing="2">URIP &amp; RIVA</text>
                  </g>

                  <!-- Hiasan Dasar Bunga -->
                  <path d="M30 236 C60 224 80 236 100 236 C120 236 140 224 170 236" stroke="#BAE6FD" stroke-width="1.2"
                    fill="none" opacity="0.7" />
                  <circle cx="45" cy="232" r="2" fill="#FDE047" />
                  <circle cx="155" cy="232" r="2" fill="#FDE047" />
                  <circle cx="100" cy="236" r="2.5" fill="#FFFFFF" />
                </svg>
              </div>

              <div
                class="absolute -bottom-5 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white border border-[#8DBBF2] shadow-md flex items-center justify-center text-[#1F4FA8]">
                <i class="fa-solid fa-heart text-sm"></i>
              </div>
            </div>

            <h1 v-reveal:fade-up="{ delay: 400 }"
              class="font-display text-6xl text-[#0A2351] font-semibold leading-none mt-4 mb-2">
              Urip
              <span class="font-script text-5xl text-[#1F4FA8] mx-2">&</span>
              Riva
            </h1>

            <svg v-reveal:zoom="{ delay: 480 }" class="w-44 h-6 mt-2 text-[#1F4FA8]">
              <use href="#orn-divider" />
            </svg>

            <div v-reveal:zoom="{ delay: 550 }"
              class="inline-flex items-center justify-center mt-5 px-8 py-3 rounded-full bg-white border border-[#8DBBF2] shadow-sm text-[#0A2351] font-body text-sm font-medium tracking-[0.3em]">
              29 . 10 . 2026
            </div>

            <a v-reveal:fade-up="{ delay: 700 }" href="#mempelai"
              class="mt-14 text-[#1F4FA8] hover:text-[#3B82F6] transition-colors flex flex-col items-center gap-2">
              <span class="text-[11px] tracking-widest">Gulir ke bawah</span>
              <div class="w-6 h-10 rounded-full border border-[#1F4FA8] flex justify-center pt-2">
                <div class="w-1 h-2 rounded-full bg-[#1F4FA8] animate-bounce"></div>
              </div>
            </a>
          </div>
        </section>

        <!-- Section: Mempelai -->
        <section id="mempelai" class="relative py-24 px-6 text-center bg-white overflow-hidden">
          <svg class="absolute top-0 left-0 w-full h-8 text-[#DCEAFB] rotate-180" viewBox="0 0 1440 60"
            preserveAspectRatio="none">
            <path fill="currentColor" d="M0 30C180 70 360 0 540 30S900 60 1080 24 1320 10 1440 30V60H0Z" />
          </svg>
          <svg class="absolute top-16 -left-3 w-14 h-36 text-[#8DBBF2]/60">
            <use href="#orn-leaf" />
          </svg>
          <svg class="absolute top-16 -right-3 w-14 h-36 text-[#8DBBF2]/60 -scale-x-100">
            <use href="#orn-leaf" />
          </svg>
          <div class="absolute inset-0 bg-dots opacity-60 pointer-events-none"></div>

          <div class="relative max-w-md mx-auto">
            <div class="mb-16">
              <p v-reveal:fade-down="{ delay: 80 }"
                class="font-arabic text-3xl text-[#0A2351] mb-4 font-bold leading-loose">
                بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
              </p>
              <h2 v-reveal:fade-down="{ delay: 200 }" class="font-display text-2xl text-[#1F4FA8] font-semibold mb-3">
                Assalamu’alaikum Wr. Wb.
              </h2>
              <svg class="w-36 h-5 mx-auto mb-4 text-[#8DBBF2]">
                <use href="#orn-divider" />
              </svg>
              <p v-reveal:fade-up="{ delay: 320 }"
                class="font-body text-sm text-[#475D85] leading-relaxed max-w-sm mx-auto">
                Dengan memohon rahmat dan ridho Allah Subhanahu Wa Ta’ala, kami mengundang Bapak/Ibu/Saudara/i untuk
                menghadiri hari bahagia pernikahan kami:
              </p>
            </div>

            <div class="space-y-14">
              <!-- Mempelai Pria -->
              <div v-reveal:fade-left="{ delay: 120 }"
                class="relative bg-gradient-to-b from-[#EEF5FF] to-white rounded-[2rem] border border-[#DCEAFB] px-6 pt-10 pb-8 shadow-lg shadow-blue-900/5 flex flex-col items-center">
                <svg class="absolute top-3 left-3 w-10 h-10 text-[#8DBBF2]">
                  <use href="#orn-corner" />
                </svg>
                <svg class="absolute top-3 right-3 w-10 h-10 text-[#8DBBF2] -scale-x-100">
                  <use href="#orn-corner" />
                </svg>
                <!-- Ilustrasi Vektor Mempelai Pria -->
                <div class="w-40 h-52 mb-7 relative group">
                  <div
                    class="absolute inset-[-8px] border border-[#1F4FA8] rounded-t-full rounded-b-2xl transition-transform duration-700 group-hover:scale-105">
                  </div>
                  <div
                    class="w-full h-full rounded-t-full rounded-b-2xl shadow-xl overflow-hidden bg-gradient-to-b from-[#EEF5FF] via-white to-[#DCEAFB] border border-[#8DBBF2]/50 flex items-center justify-center p-2 relative">
                    <svg viewBox="0 0 160 208" class="w-full h-full" fill="none">
                      <!-- Halo & Lengkungan -->
                      <circle cx="80" cy="85" r="54" fill="#DCEAFB" opacity="0.6" />
                      <circle cx="80" cy="85" r="48" fill="#FFFFFF" opacity="0.8" />
                      <path d="M20 195 V70 C20 37 47 14 80 14 C113 14 140 37 140 70 V195" stroke="#8DBBF2"
                        stroke-width="1" stroke-dasharray="2 3" opacity="0.6" />

                      <!-- Bintang Berkelip -->
                      <path d="M40 45 L42 41 L44 45 L42 49 Z" fill="#F59E0B" />
                      <path d="M120 40 L121.5 37 L123 40 L121.5 43 Z" fill="#F59E0B" />
                      <circle cx="34" cy="75" r="1.5" fill="#1F4FA8" opacity="0.4" />
                      <circle cx="126" cy="70" r="1.5" fill="#1F4FA8" opacity="0.4" />

                      <!-- Songkok / Peci -->
                      <path d="M65 48 H95 V65 H65 Z" fill="#0A1E3F" />
                      <line x1="65" y1="65" x2="95" y2="65" stroke="#F59E0B" stroke-width="1.8" />
                      <path d="M65 48 Q80 44 95 48" stroke="#163870" stroke-width="1" fill="#0A1E3F" />

                      <!-- Kepala & Leher -->
                      <ellipse cx="80" cy="76" rx="14" ry="15" fill="#FCE7D6" />
                      <path d="M66 65 Q66 76 68 80" stroke="#0A1E3F" stroke-width="2.5" stroke-linecap="round"
                        fill="none" />
                      <path d="M94 65 Q94 76 92 80" stroke="#0A1E3F" stroke-width="2.5" stroke-linecap="round"
                        fill="none" />
                      <rect x="74" y="89" width="12" height="11" fill="#FCE7D6" />

                      <!-- Kemeja & Dasi -->
                      <polygon points="72,97 80,97 81,114 80,118 79,114" fill="#FFFFFF" />
                      <polygon points="74,99 80,99 88,99 82,106 80,115 78,106" fill="#FFFFFF" stroke="#E2E8F0"
                        stroke-width="0.8" />
                      <polygon points="78,101 82,101 81,118 80,122 79,118" fill="#1F4FA8" />

                      <!-- Jas Pengantin -->
                      <path d="M42 118 C42 102 58 98 72 100 L80 120 L88 100 C102 98 118 102 118 118 L122 200 H38 Z"
                        fill="#0A2351" />
                      <path d="M56 102 L76 126 L74 155 L52 120 Z" fill="#163870" />
                      <path d="M104 102 L84 126 L86 155 L108 120 Z" fill="#163870" />
                      <circle cx="80" cy="142" r="2" fill="#F59E0B" />
                      <circle cx="80" cy="160" r="2" fill="#F59E0B" />

                      <!-- Bunga Saku (Boutonniere) -->
                      <g transform="translate(56, 122)">
                        <circle cx="0" cy="0" r="3.5" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="0.5" />
                        <circle cx="0" cy="0" r="1.5" fill="#F59E0B" />
                        <path d="M-2 3 Q-4 7 -2 10" stroke="#4ADE80" stroke-width="1.2" fill="none" />
                        <path d="M1 3 Q3 6 4 9" stroke="#22C55E" stroke-width="1" fill="none" />
                      </g>

                      <!-- Hiasan Daun Bawah -->
                      <g stroke="#8DBBF2" stroke-width="1.2" fill="none">
                        <path d="M28 190 C45 178 62 188 80 188 C98 188 115 178 132 190" />
                      </g>
                      <circle cx="48" cy="183" r="2.5" fill="#F59E0B" />
                      <circle cx="112" cy="183" r="2.5" fill="#F59E0B" />
                      <circle cx="80" cy="188" r="3" fill="#1F4FA8" />
                    </svg>
                  </div>
                  <div
                    class="absolute -bottom-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#1F4FA8] text-white flex items-center justify-center shadow-md">
                    <i class="fa-solid fa-mars text-sm"></i></div>
                </div>
                <h3 class="font-display text-xl text-[#0A2351] font-bold mt-2 mb-2 leading-tight">Muhammad Urip, S.Kom
                </h3>
                <p class="font-body text-[11px] text-[#1F4FA8] font-semibold tracking-[0.25em] mb-3">Mempelai Pria</p>
                <p class="font-body text-sm text-[#475D85]">Putra Bapak Misnari &amp; Ibu Amina</p>
              </div>

              <!-- & Divider -->
              <div class="flex items-center justify-center gap-4">
                <div class="h-px w-16 bg-gradient-to-r from-transparent to-[#8DBBF2]"></div>
                <svg class="w-7 h-7 text-[#3B82F6] animate-twinkle">
                  <use href="#orn-star" />
                </svg>
                <span class="font-script text-6xl text-[#1F4FA8] leading-none">&</span>
                <svg class="w-7 h-7 text-[#3B82F6] animate-twinkle [animation-delay:.7s]">
                  <use href="#orn-star" />
                </svg>
                <div class="h-px w-16 bg-gradient-to-l from-transparent to-[#8DBBF2]"></div>
              </div>

              <!-- Mempelai Wanita -->
              <div v-reveal:fade-right="{ delay: 180 }"
                class="relative bg-gradient-to-b from-[#EEF5FF] to-white rounded-[2rem] border border-[#DCEAFB] px-6 pt-10 pb-8 shadow-lg shadow-blue-900/5 flex flex-col items-center">
                <svg class="absolute top-3 left-3 w-10 h-10 text-[#8DBBF2]">
                  <use href="#orn-corner" />
                </svg>
                <svg class="absolute top-3 right-3 w-10 h-10 text-[#8DBBF2] -scale-x-100">
                  <use href="#orn-corner" />
                </svg>

                <!-- Ilustrasi Vektor Mempelai Wanita -->
                <div class="w-40 h-52 mb-7 relative group">
                  <div
                    class="absolute inset-[-8px] border border-[#1F4FA8] rounded-t-full rounded-b-2xl transition-transform duration-700 group-hover:scale-105">
                  </div>
                  <div
                    class="w-full h-full rounded-t-full rounded-b-2xl shadow-xl overflow-hidden bg-gradient-to-b from-[#EEF5FF] via-white to-[#DCEAFB] border border-[#8DBBF2]/50 flex items-center justify-center p-2 relative">
                    <svg viewBox="0 0 160 208" class="w-full h-full" fill="none">
                      <!-- Halo & Lengkungan -->
                      <circle cx="80" cy="85" r="54" fill="#DCEAFB" opacity="0.6" />
                      <circle cx="80" cy="85" r="48" fill="#FFFFFF" opacity="0.8" />
                      <path d="M20 195 V70 C20 37 47 14 80 14 C113 14 140 37 140 70 V195" stroke="#8DBBF2"
                        stroke-width="1" stroke-dasharray="2 3" opacity="0.6" />

                      <!-- Bintang Berkelip -->
                      <path d="M38 42 L40 38 L42 42 L40 46 Z" fill="#F59E0B" />
                      <path d="M122 45 L123.5 42 L125 45 L123.5 48 Z" fill="#F59E0B" />
                      <circle cx="30" cy="80" r="1.5" fill="#3B82F6" opacity="0.5" />
                      <circle cx="130" cy="80" r="1.5" fill="#3B82F6" opacity="0.5" />

                      <!-- Selendang / Veil Halus -->
                      <path d="M46 62 C34 90 32 140 36 195 C46 175 48 135 52 100 Z" fill="#FFFFFF" opacity="0.5" />
                      <path d="M114 62 C126 90 128 140 124 195 C114 175 112 135 108 100 Z" fill="#FFFFFF"
                        opacity="0.5" />
                      <path d="M38 120 C36 150 38 180 40 200" stroke="#BAE6FD" stroke-width="0.8"
                        stroke-dasharray="2 3" />
                      <path d="M122 120 C124 150 122 180 120 200" stroke="#BAE6FD" stroke-width="0.8"
                        stroke-dasharray="2 3" />

                      <!-- Hijab Syar'i -->
                      <path
                        d="M80 46 C64 46 54 58 54 78 C54 94 60 106 58 124 C54 142 44 165 42 200 H118 C116 165 106 142 102 124 C100 106 106 94 106 78 C106 58 96 46 80 46 Z"
                        fill="#F8FAFC" />
                      <path
                        d="M60 115 C68 135 78 145 80 145 C82 145 92 135 100 115 C92 130 84 135 80 135 C76 135 68 130 60 115 Z"
                        fill="#E2E8F0" />

                      <!-- Mahkota Tiara Emas -->
                      <g transform="translate(80, 48)">
                        <path d="M-14 0 L-9 -8 L-4 0 L0 -10 L4 0 L9 -8 L14 0" stroke="#F59E0B" stroke-width="1.4"
                          fill="none" stroke-linejoin="round" />
                        <circle cx="0" cy="-10" r="1.8" fill="#FFFFFF" stroke="#F59E0B" stroke-width="0.8" />
                        <circle cx="-9" cy="-8" r="1.3" fill="#FFFFFF" />
                        <circle cx="9" cy="-8" r="1.3" fill="#FFFFFF" />
                        <circle cx="-4" cy="0" r="1" fill="#F59E0B" />
                        <circle cx="4" cy="0" r="1" fill="#F59E0B" />
                      </g>

                      <!-- Wajah Siluet -->
                      <ellipse cx="80" cy="74" rx="12.5" ry="13.5" fill="#FCE7D6" />
                      <path d="M67 68 C67 60 72 56 80 56 C88 56 93 60 93 68 C93 78 88 88 80 88 C72 88 67 78 67 68 Z"
                        stroke="#E2E8F0" stroke-width="1.2" fill="none" />
                      <path d="M70 60 Q80 57 90 60" stroke="#CBD5E1" stroke-width="1.8" fill="none" />

                      <!-- Gaun Pengantin -->
                      <path
                        d="M60 140 C68 148 76 150 80 150 C84 150 92 148 100 140 C106 155 110 175 114 200 H46 C50 175 54 155 60 140 Z"
                        fill="#F1F5F9" />
                      <path d="M68 142 Q80 152 92 142" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="2 3"
                        fill="none" />

                      <!-- Buket Bunga Mawar Pengantin -->
                      <g transform="translate(80, 168)">
                        <circle cx="0" cy="-4" r="5" fill="#F43F5E" />
                        <circle cx="-5" cy="-2" r="4.2" fill="#FB7185" />
                        <circle cx="5" cy="-2" r="4.2" fill="#FDA4AF" />
                        <circle cx="-3" cy="-7" r="3.5" fill="#FFFFFF" stroke="#FDA4AF" stroke-width="0.5" />
                        <circle cx="3" cy="-7" r="3.5" fill="#FECDD3" />
                        <path d="M-8 0 Q0 -3 8 0" stroke="#4ADE80" stroke-width="1.5" fill="none" />
                        <path d="M-2 4 L-5 16 M2 4 L5 16" stroke="#38BDF8" stroke-width="1.5" />
                        <circle cx="0" cy="4" r="2.5" fill="#3B82F6" />
                      </g>

                      <!-- Hiasan Daun Bawah -->
                      <g stroke="#8DBBF2" stroke-width="1.2" fill="none">
                        <path d="M28 190 C45 178 62 188 80 188 C98 188 115 178 132 190" />
                      </g>
                      <circle cx="48" cy="183" r="2.5" fill="#F59E0B" />
                      <circle cx="112" cy="183" r="2.5" fill="#F59E0B" />
                      <circle cx="80" cy="188" r="3" fill="#3B82F6" />
                    </svg>
                  </div>
                  <div
                    class="absolute -bottom-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#3B82F6] text-white flex items-center justify-center shadow-md">
                    <i class="fa-solid fa-venus text-sm"></i></div>
                </div>
                <h3 class="font-display text-xl text-[#0A2351] font-bold mt-2 mb-2 leading-tight">Riva Maghviroh, S.Kom
                </h3>
                <p class="font-body text-[11px] text-[#1F4FA8] font-semibold tracking-[0.25em] mb-3">Mempelai Wanita</p>
                <p class="font-body text-sm text-[#475D85]">Putri Bapak Rudi Hartono &amp; Ibu Embun</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Section: Acara -->
        <section id="acara"
          class="relative py-24 px-6 text-center bg-[radial-gradient(ellipse_at_top,#1F4FA8_0%,#0A2351_75%)] text-white overflow-hidden">
          <div class="absolute inset-0 bg-dots-light pointer-events-none"></div>
          <div class="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-sky-400/20 blur-3xl"></div>
          <svg class="absolute top-4 left-4 w-20 h-20 text-sky-200/50">
            <use href="#orn-corner" />
          </svg>
          <svg class="absolute top-4 right-4 w-20 h-20 text-sky-200/50 -scale-x-100">
            <use href="#orn-corner" />
          </svg>
          <svg class="absolute bottom-4 left-4 w-20 h-20 text-sky-200/50 -scale-y-100">
            <use href="#orn-corner" />
          </svg>
          <svg class="absolute bottom-4 right-4 w-20 h-20 text-sky-200/50 rotate-180">
            <use href="#orn-corner" />
          </svg>
          <svg class="absolute top-[30%] left-[6%] w-3 h-3 text-white animate-twinkle">
            <use href="#orn-star" />
          </svg>
          <svg class="absolute top-[52%] right-[6%] w-4 h-4 text-sky-200 animate-twinkle [animation-delay:1s]">
            <use href="#orn-star" />
          </svg>

          <div class="max-w-md mx-auto relative z-10">
            <span v-reveal:fade-down="{ delay: 80 }"
              class="font-body text-xs uppercase tracking-[0.4em] text-sky-200 font-medium mb-4 block">Save The
              Date</span>
            <h2 v-reveal:fade-down="{ delay: 180 }" class="font-display text-5xl font-semibold mb-4">Waktu & Acara</h2>
            <svg class="w-40 h-5 mx-auto mb-6 text-sky-300">
              <use href="#orn-divider" />
            </svg>
            <p v-reveal:fade-up="{ delay: 280 }"
              class="font-body text-sm text-sky-100/80 max-w-sm mx-auto mb-10 leading-relaxed">
              Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan
              memberikan doa restu.
            </p>

            <!-- Countdown -->
            <div v-if="!EventSection_isFinished" class="grid grid-cols-4 gap-3 mb-14">
              <div v-reveal:zoom="{ delay: 100 }"
                class="relative aspect-square rounded-full bg-white/10 backdrop-blur-sm border border-sky-200/40 flex flex-col items-center justify-center shadow-lg ring-4 ring-white/5">
                <span class="font-display text-3xl font-bold text-white leading-none">{{
                  EventSection_formatNum(EventSection_days) }}</span>
                <span class="font-body text-[10px] text-sky-200 tracking-wider mt-1">Hari</span>
              </div>
              <div v-reveal:zoom="{ delay: 180 }"
                class="relative aspect-square rounded-full bg-white/10 backdrop-blur-sm border border-sky-200/40 flex flex-col items-center justify-center shadow-lg ring-4 ring-white/5">
                <span class="font-display text-3xl font-bold text-white leading-none">{{
                  EventSection_formatNum(EventSection_hours) }}</span>
                <span class="font-body text-[10px] text-sky-200 tracking-wider mt-1">Jam</span>
              </div>
              <div v-reveal:zoom="{ delay: 260 }"
                class="relative aspect-square rounded-full bg-white/10 backdrop-blur-sm border border-sky-200/40 flex flex-col items-center justify-center shadow-lg ring-4 ring-white/5">
                <span class="font-display text-3xl font-bold text-white leading-none">{{
                  EventSection_formatNum(EventSection_minutes) }}</span>
                <span class="font-body text-[10px] text-sky-200 tracking-wider mt-1">Menit</span>
              </div>
              <div v-reveal:zoom="{ delay: 340 }"
                class="relative aspect-square rounded-full bg-white/10 backdrop-blur-sm border border-sky-200/40 flex flex-col items-center justify-center shadow-lg ring-4 ring-white/5">
                <span class="font-display text-3xl font-bold text-white leading-none">{{
                  EventSection_formatNum(EventSection_seconds) }}</span>
                <span class="font-body text-[10px] text-sky-200 tracking-wider mt-1">Detik</span>
              </div>
            </div>
            <div v-else class="font-display text-2xl text-sky-200 mb-12 font-semibold">
              Alhamdulillah, Acara Telah Berlangsung
            </div>

            <!-- Card Acara -->
            <div v-reveal:flip="{ delay: 150 }"
              class="relative bg-white text-[#0A2351] rounded-t-[8rem] rounded-b-3xl px-8 pt-16 pb-10 mb-10 shadow-2xl">
              <div
                class="absolute inset-2 rounded-t-[7.6rem] rounded-b-2xl border border-[#8DBBF2]/60 pointer-events-none">
              </div>
              <div
                class="absolute top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#EEF5FF] border border-[#8DBBF2] flex items-center justify-center">
                <i class="fa-solid fa-champagne-glasses text-xl text-[#1F4FA8]"></i>
              </div>
              <h3 class="font-display text-3xl font-bold mt-4 mb-2">Resepsi & Tasyakuran</h3>
              <svg class="w-32 h-4 mx-auto my-3 text-[#8DBBF2]">
                <use href="#orn-divider" />
              </svg>
              <p class="font-body text-sm font-semibold tracking-wide mb-4">Kamis, 29 Oktober 2026</p>
              <div
                class="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#EEF5FF] border border-[#DCEAFB] text-xs font-semibold text-[#1F4FA8]">
                <i class="fa-regular fa-clock"></i> Waktu: Bebas / Fleksibel
              </div>
              <p class="font-body text-xs text-[#5B7199] leading-relaxed mt-5">
                Bertempat di kediaman mempelai, kami menantikan kehadiran dan kehangatan doa restu dari
                Bapak/Ibu/Saudara/i sekalian.
              </p>
            </div>

            <a :href="EventSection_calendarUrl" target="_blank" rel="noopener noreferrer"
              class="inline-block bg-white/10 border border-sky-200/60 text-white hover:bg-white hover:text-[#0A2351] rounded-full text-xs font-semibold tracking-wider py-4 px-8 transition-colors">
              <i class="fa-regular fa-calendar-plus mr-2"></i> Ingatkan di Kalender
            </a>
          </div>
        </section>

        <!-- Section: Lokasi -->
        <section id="lokasi"
          class="relative py-24 px-6 text-center bg-gradient-to-b from-[#EEF5FF] to-white overflow-hidden">
          <div class="absolute inset-0 bg-dots pointer-events-none"></div>
          <svg class="absolute top-6 -left-3 w-14 h-36 text-[#8DBBF2]/60">
            <use href="#orn-leaf" />
          </svg>
          <svg class="absolute top-6 -right-3 w-14 h-36 text-[#8DBBF2]/60 -scale-x-100">
            <use href="#orn-leaf" />
          </svg>

          <div class="relative max-w-md mx-auto">
            <span v-reveal:fade-down="{ delay: 80 }"
              class="font-body text-xs uppercase tracking-[0.4em] text-[#1F4FA8] font-medium mb-4 block">Denah
              Lokasi</span>
            <h2 v-reveal:fade-down="{ delay: 180 }" class="font-display text-5xl text-[#0A2351] font-semibold mb-4">
              Lokasi Acara</h2>
            <svg class="w-40 h-5 mx-auto mb-6 text-[#8DBBF2]">
              <use href="#orn-divider" />
            </svg>
            <p v-reveal:fade-up="{ delay: 280 }"
              class="font-body text-sm text-[#475D85] max-w-sm mx-auto mb-10 leading-relaxed">
              Silakan ikuti petunjuk peta digital di bawah ini untuk menuju ke tempat acara pernikahan kami.
            </p>

            <div v-reveal:flip="{ delay: 120 }"
              class="relative bg-white rounded-[2rem] shadow-xl shadow-blue-900/10 border border-[#DCEAFB] p-3">
              <div class="relative w-full h-72 bg-[#EEF5FF] rounded-3xl overflow-hidden border border-[#DCEAFB]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3952.6407586978016!2d113.450688!3d-7.827793000000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zN8KwNDknNDAuMSJTIDExM8KwMjcnMDIuNSJF!5e0!3m2!1sid!2sid!4v1790617906299!5m2!1sid!2sid"
                  class="w-full h-full border-0" allowfullscreen="" loading="lazy"
                  referrerpolicy="strict-origin-when-cross-origin" title="Peta Lokasi Pernikahan Urip & Riva"></iframe>
              </div>
              <div class="px-4 pt-6 pb-4">
                <div
                  class="w-11 h-11 mx-auto -mt-12 mb-3 rounded-full bg-[#1F4FA8] text-white border-4 border-white flex items-center justify-center shadow-md">
                  <i class="fa-solid fa-location-dot"></i>
                </div>
                <h3 class="font-display text-2xl text-[#0A2351] font-bold mb-1"> Kediaman</h3>
                <p class="font-body text-xs text-[#5B7199] mb-6">Gading, Probolinggo, Jawa Timur</p>
                <a href="https://maps.app.goo.gl/FjpRyvvA4QUSrKvJ9" target="_blank"
                  class="block w-full bg-gradient-to-r from-[#0A2351] to-[#1F4FA8] hover:from-[#1F4FA8] hover:to-[#3B82F6] text-white rounded-full text-xs font-semibold tracking-wider py-4 transition-all">
                  <i class="fa-solid fa-diamond-turn-right mr-2"></i> Buka Google Maps
                </a>
              </div>
            </div>
          </div>
        </section>

        <!-- Section: Kisah Bahagia (Pengganti Galeri Foto dengan Ilustrasi Vektor & Cerita) -->
        <section id="kisah" class="relative py-24 px-6 text-center bg-white overflow-hidden">
          <div id="gallery" class="absolute -top-10"></div>
          <svg class="absolute top-4 left-4 w-16 h-16 text-[#8DBBF2]">
            <use href="#orn-corner" />
          </svg>
          <svg class="absolute top-4 right-4 w-16 h-16 text-[#8DBBF2] -scale-x-100">
            <use href="#orn-corner" />
          </svg>
          <svg class="absolute top-20 -left-3 w-14 h-36 text-[#8DBBF2]/50">
            <use href="#orn-leaf" />
          </svg>
          <svg class="absolute top-20 -right-3 w-14 h-36 text-[#8DBBF2]/50 -scale-x-100">
            <use href="#orn-leaf" />
          </svg>

          <div class="max-w-md mx-auto relative">
            <span v-reveal:fade-down="{ delay: 80 }"
              class="font-body text-xs uppercase tracking-[0.4em] text-[#1F4FA8] font-medium mb-4 block">Perjalanan
              Cinta</span>
            <h2 v-reveal:fade-down="{ delay: 180 }" class="font-display text-5xl text-[#0A2351] font-semibold mb-4">
              Kisah Bahagia</h2>
            <svg class="w-40 h-5 mx-auto mb-6 text-[#8DBBF2]">
              <use href="#orn-divider" />
            </svg>
            <p v-reveal:fade-up="{ delay: 280 }"
              class="font-body text-sm text-[#475D85] max-w-sm mx-auto mb-10 leading-relaxed">
              Setiap langkah dan ketetapan takdir yang mengiringi kami menuju gerbang pernikahan yang suci dan penuh
              berkah.
            </p>

            <!-- Grid 4 Milestone Cards -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 text-left">
              <div v-for="(story, index) in StorySection_milestones" :key="index" v-reveal:zoom="{ delay: index * 100 }"
                class="group relative bg-gradient-to-b from-[#EEF5FF] via-white to-[#EEF5FF]/50 rounded-3xl p-5 border border-[#DCEAFB] shadow-md shadow-blue-900/5 hover:shadow-xl hover:border-[#8DBBF2] transition-all duration-300 flex flex-col justify-between cursor-pointer"
                @click="StorySection_openStory(story)">

                <div>
                  <div class="flex items-center justify-between mb-3">
                    <div
                      class="w-12 h-12 rounded-2xl bg-white border border-[#DCEAFB] shadow-xs flex items-center justify-center text-[#1F4FA8] group-hover:scale-110 group-hover:bg-[#1F4FA8] group-hover:text-white transition-all duration-300">
                      <i :class="[story.icon, 'text-xl']"></i>
                    </div>
                    <span
                      class="px-2.5 py-1 rounded-full bg-white border border-[#8DBBF2]/70 text-[#1F4FA8] font-body text-[10px] font-bold tracking-wider">
                      {{ story.year }}
                    </span>
                  </div>

                  <span
                    class="font-body text-[10px] font-semibold uppercase tracking-wider text-[#3B82F6] block mb-0.5">
                    {{ story.step }}
                  </span>
                  <h3 class="font-display text-2xl font-bold text-[#0A2351] mb-1.5 leading-tight">
                    {{ story.title }}
                  </h3>
                  <p class="font-body text-xs text-[#5B7199] leading-relaxed line-clamp-3">
                    {{ story.desc }}
                  </p>
                </div>

                <div
                  class="mt-4 pt-2.5 border-t border-[#DCEAFB]/70 flex items-center justify-between text-[11px] font-semibold text-[#1F4FA8] group-hover:text-[#3B82F6]">
                  <span>Baca Kisah</span>
                  <i
                    class="fa-solid fa-arrow-right text-[10px] transform group-hover:translate-x-1 transition-transform"></i>
                </div>
              </div>
            </div>

            <!-- Kartu Kutipan Hadits Pernikahan -->
            <div v-reveal:flip="{ delay: 200 }"
              class="relative bg-gradient-to-br from-[#0A2351] to-[#1F4FA8] text-white rounded-3xl p-6 sm:p-7 shadow-xl overflow-hidden text-center">
              <div class="absolute inset-0 bg-dots-light pointer-events-none opacity-40"></div>
              <svg class="absolute -top-10 -right-10 w-36 h-36 text-sky-200/10 animate-spin-slow">
                <use href="#orn-mandala" />
              </svg>
              <div class="relative z-10">
                <svg class="w-10 h-10 mx-auto mb-3 text-sky-200">
                  <use href="#orn-flower" />
                </svg>
                <p class="font-arabic text-xl sm:text-2xl text-sky-100 font-bold mb-3 leading-loose">
                  يَا مَعْشَرَ الشَّبَابِ مَنِ اسْتَطَاعَ مِنْكُمُ الْبَاءَةَ فَلْيَتَزَوَّجْ
                </p>
                <p class="font-display italic text-sm text-sky-50 leading-relaxed mb-3">
                  "Wahai para pemuda, barangsiapa di antara kalian telah mampu menikah, maka menikahlah, karena
                  sesungguhnya pernikahan itu lebih menundukkan pandangan dan lebih menjaga kemaluan."
                </p>
                <span class="font-body text-[11px] text-sky-200 tracking-widest uppercase font-semibold">
                  — HR. Bukhari &amp; Muslim —
                </span>
              </div>
            </div>

            <!-- Modal Kisah Detail -->
            <div v-if="StorySection_selectedStory"
              class="fixed inset-0 z-[60] bg-[#061633]/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
              @click.self="StorySection_closeStory">
              <div
                class="relative max-w-sm w-full bg-white rounded-3xl p-7 text-center shadow-2xl border border-[#DCEAFB]">
                <button class="absolute top-4 right-4 text-[#8DA0BF] hover:text-[#0A2351] text-xl transition-colors p-2"
                  @click="StorySection_closeStory" aria-label="Tutup cerita">
                  <i class="fa-solid fa-xmark"></i>
                </button>
                <div
                  class="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#EEF5FF] text-[#1F4FA8] border border-[#8DBBF2] flex items-center justify-center text-2xl shadow-sm">
                  <i :class="StorySection_selectedStory.icon"></i>
                </div>
                <span
                  class="px-3 py-1 rounded-full bg-[#EEF5FF] text-[#1F4FA8] font-body text-[11px] font-bold tracking-widest uppercase">
                  {{ StorySection_selectedStory.year }}
                </span>
                <h3 class="font-display text-3xl font-bold text-[#0A2351] mt-3 mb-1">
                  {{ StorySection_selectedStory.title }}
                </h3>
                <p class="font-body text-xs text-[#3B82F6] font-semibold uppercase tracking-wider mb-4">
                  {{ StorySection_selectedStory.step }}
                </p>
                <svg class="w-32 h-4 mx-auto mb-4 text-[#8DBBF2]">
                  <use href="#orn-divider" />
                </svg>
                <p class="font-body text-sm text-[#475D85] leading-relaxed text-justify mb-6">
                  {{ StorySection_selectedStory.fullStory }}
                </p>
                <button type="button"
                  class="w-full py-3 bg-[#1F4FA8] hover:bg-[#0A2351] text-white text-xs font-semibold rounded-full tracking-wider uppercase transition-colors"
                  @click="StorySection_closeStory">
                  Tutup Kisah
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- Section: Gift -->
        <section id="gift"
          class="relative py-24 px-6 text-center bg-[radial-gradient(ellipse_at_bottom,#1F4FA8_0%,#0A2351_75%)] text-white overflow-hidden">
          <div class="absolute inset-0 bg-dots-light pointer-events-none"></div>
          <svg class="absolute top-6 -left-3 w-14 h-36 text-sky-200/40">
            <use href="#orn-leaf" />
          </svg>
          <svg class="absolute top-6 -right-3 w-14 h-36 text-sky-200/40 -scale-x-100">
            <use href="#orn-leaf" />
          </svg>
          <svg class="absolute top-[40%] left-[8%] w-3 h-3 text-white animate-twinkle">
            <use href="#orn-star" />
          </svg>
          <svg class="absolute bottom-[12%] right-[10%] w-4 h-4 text-sky-200 animate-twinkle [animation-delay:.9s]">
            <use href="#orn-star" />
          </svg>

          <div class="relative max-w-md mx-auto">
            <span v-reveal:fade-down="{ delay: 80 }"
              class="font-body text-xs uppercase tracking-[0.4em] text-sky-200 font-medium mb-4 block">Tanda
              Kasih</span>
            <h2 v-reveal:fade-down="{ delay: 180 }" class="font-display text-5xl font-semibold mb-4">Wedding Gift</h2>
            <svg class="w-40 h-5 mx-auto mb-6 text-sky-300">
              <use href="#orn-divider" />
            </svg>
            <p v-reveal:fade-up="{ delay: 280 }"
              class="font-body text-sm text-sky-100/80 max-w-sm mx-auto mb-10 leading-relaxed">
              Doa restu Anda merupakan karunia terindah bagi kami. Namun jika memberi adalah ungkapan kasih, kami
              menerima tanda kasih Anda dengan penuh rasa syukur.
            </p>

            <!-- Kartu rekening -->
            <div v-reveal:flip="{ delay: 140 }"
              class="relative rounded-3xl p-7 text-left bg-gradient-to-br from-white via-[#EEF5FF] to-[#DCEAFB] text-[#0A2351] shadow-2xl overflow-hidden">
              <div class="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#8DBBF2]/30"></div>
              <div class="absolute -bottom-14 -left-10 w-44 h-44 rounded-full bg-[#1F4FA8]/10"></div>
              <svg class="absolute bottom-3 right-3 w-20 h-20 text-[#8DBBF2]/50 animate-spin-slow">
                <use href="#orn-flower" />
              </svg>

              <div class="relative flex items-center justify-between mb-8">
                <div class="w-11 h-8 rounded-md bg-gradient-to-br from-[#8DBBF2] to-[#1F4FA8] opacity-80"></div>
                <span
                  class="px-4 py-1.5 rounded-full bg-white border border-[#8DBBF2] text-[#1F4FA8] font-body text-xs font-bold tracking-widest">Bank
                  Seabank</span>
              </div>
              <p class="relative font-body text-[11px] text-[#5B7199]">Nomor Rekening</p>
              <p class="relative font-display text-4xl font-bold tracking-wider my-1">901271693097</p>
              <p class="relative font-body text-sm font-semibold mb-6">a.n Muhammad Urip</p>

              <button type="button"
                class="relative w-full bg-gradient-to-r from-[#0A2351] to-[#1F4FA8] hover:from-[#1F4FA8] hover:to-[#3B82F6] text-white rounded-full text-xs font-semibold tracking-wider py-4 transition-all"
                @click="GiftSection_copyAccount('901271693097', 'seabank')">
                <i :class="GiftSection_copiedId === 'seabank' ? 'fa-solid fa-check text-emerald-300' : 'fa-regular fa-copy'"
                  class="mr-2 text-sm"></i>
                {{ GiftSection_copiedId === 'seabank' ? 'Berhasil Disalin!' : 'Salin Nomor Rekening' }}
              </button>
            </div>
          </div>
        </section>

        <!-- Section: Ucapan -->
        <section id="ucapan"
          class="relative py-24 px-6 text-center bg-gradient-to-b from-[#EEF5FF] to-white overflow-hidden">
          <div class="absolute inset-0 bg-dots pointer-events-none"></div>
          <svg class="absolute top-4 left-4 w-16 h-16 text-[#8DBBF2]">
            <use href="#orn-corner" />
          </svg>
          <svg class="absolute top-4 right-4 w-16 h-16 text-[#8DBBF2] -scale-x-100">
            <use href="#orn-corner" />
          </svg>

          <div class="relative max-w-md mx-auto">
            <span v-reveal:fade-down="{ delay: 80 }"
              class="font-body text-xs uppercase tracking-[0.4em] text-[#1F4FA8] font-medium mb-4 block">Doa
              Restu</span>
            <h2 v-reveal:fade-down="{ delay: 180 }" class="font-display text-5xl text-[#0A2351] font-semibold mb-4">
              Kirimkan Ucapan</h2>
            <svg class="w-40 h-5 mx-auto mb-6 text-[#8DBBF2]">
              <use href="#orn-divider" />
            </svg>
            <p v-reveal:fade-up="{ delay: 280 }"
              class="font-body text-sm text-[#475D85] max-w-sm mx-auto mb-10 leading-relaxed">
              Tuliskan untaian doa dan ucapan terbaik Anda untuk mengiringi langkah pernikahan kami.
            </p>

            <!-- Statistik -->
            <div class="grid grid-cols-4 gap-2 mb-10">
              <div v-reveal:zoom="{ delay: 100 }"
                class="bg-white py-3 rounded-2xl border border-[#8DBBF2]/60 shadow-sm">
                <span class="font-display text-2xl font-bold text-[#0A2351] block leading-none">{{
                  WishesSection_stats.total }}</span>
                <span class="font-body text-[10px] text-[#5B7199]">Total</span>
              </div>
              <div v-reveal:zoom="{ delay: 180 }" class="bg-white py-3 rounded-2xl border border-emerald-200 shadow-sm">
                <span class="font-display text-2xl font-bold text-emerald-600 block leading-none">{{
                  WishesSection_stats.attendance.hadir }}</span>
                <span class="font-body text-[10px] text-emerald-600">Hadir</span>
              </div>
              <div v-reveal:zoom="{ delay: 260 }" class="bg-white py-3 rounded-2xl border border-amber-200 shadow-sm">
                <span class="font-display text-2xl font-bold text-amber-600 block leading-none">{{
                  WishesSection_stats.attendance.masih_ragu }}</span>
                <span class="font-body text-[10px] text-amber-600">Ragu</span>
              </div>
              <div v-reveal:zoom="{ delay: 340 }" class="bg-white py-3 rounded-2xl border border-rose-200 shadow-sm">
                <span class="font-display text-2xl font-bold text-rose-600 block leading-none">{{
                  WishesSection_stats.attendance.tidak_hadir }}</span>
                <span class="font-body text-[10px] text-rose-600">Absen</span>
              </div>
            </div>

            <!-- Form -->
            <div v-reveal:flip="{ delay: 150 }"
              class="relative bg-white p-6 sm:p-8 rounded-[2rem] border border-[#DCEAFB] shadow-xl shadow-blue-900/10 text-left mb-12">
              <svg class="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 text-[#1F4FA8] bg-white rounded-full p-1">
                <use href="#orn-flower" />
              </svg>
              <form @submit.prevent="WishesSection_handleSubmit" class="space-y-5 pt-2">
                <div>
                  <div class="flex items-center justify-between mb-2">
                    <label class="block font-body text-xs font-semibold text-[#0A2351]">Nama Anda</label>
                    <span
                      v-if="isGuestLocked || (WishesSection_guestName && WishesSection_guestName !== 'Bapak/Ibu/Saudara/i')"
                      class="text-[10px] font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200 flex items-center gap-1">
                      <i class="fa-solid fa-lock text-[9px]"></i> Sesuai Undangan
                    </span>
                  </div>
                  <div class="relative">
                    <input v-model="WishesSection_form.name" type="text"
                      :readonly="isGuestLocked || (WishesSection_guestName && WishesSection_guestName !== 'Bapak/Ibu/Saudara/i')"
                      :class="[
                        'w-full px-4 py-3 rounded-xl border border-[#DCEAFB] text-sm focus:outline-none transition-all',
                        (isGuestLocked || (WishesSection_guestName && WishesSection_guestName !== 'Bapak/Ibu/Saudara/i'))
                          ? 'bg-[#EBF2FC] text-[#0A2351] font-semibold cursor-not-allowed select-none pr-10'
                          : 'bg-[#EEF5FF]/60 text-sm focus:border-[#1F4FA8] focus:ring-2 focus:ring-[#8DBBF2]/40'
                      ]" placeholder="Contoh: Budi & Keluarga" required />
                    <i v-if="isGuestLocked || (WishesSection_guestName && WishesSection_guestName !== 'Bapak/Ibu/Saudara/i')"
                      class="fa-solid fa-lock absolute right-4 top-1/2 -translate-y-1/2 text-blue-400 text-xs"></i>
                  </div>
                </div>
                <div>
                  <label class="block font-body text-xs font-semibold text-[#0A2351] mb-2">Kehadiran</label>
                  <select v-model="WishesSection_form.attendance"
                    class="w-full px-4 py-3 rounded-xl border border-[#DCEAFB] bg-[#EEF5FF]/60 text-sm focus:outline-none focus:border-[#1F4FA8] focus:ring-2 focus:ring-[#8DBBF2]/40">
                    <option value="hadir">✅ Hadir</option>
                    <option value="masih_ragu">🤔 Masih Ragu</option>
                    <option value="tidak_hadir">❌ Tidak Hadir</option>
                  </select>
                </div>
                <div>
                  <label class="block font-body text-xs font-semibold text-[#0A2351] mb-2">Pesan & Doa</label>
                  <textarea v-model="WishesSection_form.message" rows="4"
                    class="w-full px-4 py-3 rounded-xl border border-[#DCEAFB] bg-[#EEF5FF]/60 text-sm focus:outline-none focus:border-[#1F4FA8] focus:ring-2 focus:ring-[#8DBBF2]/40"
                    placeholder="Tuliskan doa restu untuk Urip & Riva..." required></textarea>
                </div>

                <div v-if="WishesSection_successMessage"
                  class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
                  <span class="font-bold">Alhamdulillah!</span> {{ WishesSection_successMessage }}
                </div>
                <div v-if="WishesSection_errorMessage"
                  class="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                  {{ WishesSection_errorMessage }}
                </div>

                <button type="submit"
                  class="w-full bg-gradient-to-r from-[#0A2351] to-[#1F4FA8] hover:from-[#1F4FA8] hover:to-[#3B82F6] text-white transition-all text-xs font-semibold tracking-wider py-4 rounded-full disabled:opacity-60"
                  :disabled="WishesSection_isSubmitting">
                  <i v-if="WishesSection_isSubmitting" class="fa-solid fa-spinner fa-spin mr-2"></i>
                  <i v-else class="fa-solid fa-paper-plane mr-2"></i>
                  {{ WishesSection_isSubmitting ? 'Mengirim...' : 'Kirim Ucapan' }}
                </button>
              </form>
            </div>

            <!-- List Ucapan -->
            <div class="text-left">
              <h3
                class="font-display text-2xl text-[#0A2351] font-bold mb-6 text-center border-b border-[#DCEAFB] pb-4">
                Daftar Ucapan ({{ WishesSection_totalWishes }})
              </h3>

              <div v-if="WishesSection_isLoading && WishesSection_wishes.length === 0" class="text-center py-10">
                <i class="fa-solid fa-circle-notch fa-spin text-2xl text-[#1F4FA8]"></i>
              </div>
              <div v-else-if="WishesSection_wishes.length === 0"
                class="text-center py-10 border border-dashed border-[#8DBBF2] bg-white rounded-2xl">
                <p class="font-body text-sm text-[#5B7199]">Belum ada ucapan. Jadilah yang pertama!</p>
              </div>

              <div v-else class="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                <div v-for="wish in WishesSection_wishes" :key="wish.id"
                  class="bg-white p-5 rounded-2xl border border-[#DCEAFB] shadow-sm flex items-start gap-4 hover:border-[#1F4FA8] hover:shadow-md transition-all">
                  <div
                    class="w-10 h-10 rounded-full bg-gradient-to-br from-[#1F4FA8] to-[#0A2351] text-white font-display font-bold text-base flex items-center justify-center flex-shrink-0">
                    {{ WishesSection_getInitials(wish.name) }}
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between gap-2 mb-1">
                      <h4 class="font-body text-sm font-bold text-[#0A2351] truncate">{{ wish.name }}</h4>
                      <span
                        :class="['px-2.5 py-1 rounded-full border text-[10px] font-semibold', WishesSection_getBadgeClass(wish.attendance)]">
                        {{ WishesSection_formatAttendance(wish.attendance) }}
                      </span>
                    </div>
                    <p class="font-body text-xs text-[#475D85] leading-relaxed break-words">{{ wish.message }}</p>
                    <div class="flex items-center justify-between mt-3 pt-3 border-t border-[#DCEAFB]">
                      <span class="font-body text-[10px] text-[#8DA0BF]">{{ WishesSection_formatDate(wish.created_at)
                        }}</span>
                      <button type="button" class="flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
                        :class="WishesSection_isWishLiked(wish.id) ? 'text-rose-500' : 'text-[#8DA0BF] hover:text-rose-500'"
                        @click="WishesSection_handleLike(wish)">
                        <i
                          :class="WishesSection_isWishLiked(wish.id) ? 'fa-solid fa-heart' : 'fa-regular fa-heart'"></i>
                        <span>{{ wish.likes || 0 }}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div v-if="WishesSection_hasMore" class="text-center pt-4">
                  <button type="button" class="text-xs font-semibold text-[#1F4FA8] hover:text-[#3B82F6]"
                    :disabled="WishesSection_isLoadingMore" @click="WishesSection_loadMore">
                    <i v-if="WishesSection_isLoadingMore" class="fa-solid fa-spinner fa-spin mr-1"></i>
                    {{ WishesSection_isLoadingMore ? 'Memuat...' : 'Muat Lebih Banyak' }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Footer -->
        <footer
          class="relative py-24 px-6 pb-36 md:pb-24 text-center bg-[radial-gradient(ellipse_at_top,#1F4FA8_0%,#0A2351_75%)] text-white overflow-hidden">
          <svg class="absolute top-0 left-0 w-full h-8 text-[#fff]" viewBox="0 0 1440 60" preserveAspectRatio="none">
            <path fill="currentColor" d="M0 0H1440V30C1260 70 1080 0 900 30S540 60 360 24 120 10 0 30Z" />
          </svg>
          <div class="absolute inset-0 bg-dots-light pointer-events-none"></div>
          <svg class="absolute bottom-4 left-4 w-20 h-20 text-sky-200/50 -scale-y-100">
            <use href="#orn-corner" />
          </svg>
          <svg class="absolute bottom-4 right-4 w-20 h-20 text-sky-200/50 rotate-180">
            <use href="#orn-corner" />
          </svg>
          <svg class="absolute top-[30%] left-[8%] w-3 h-3 text-white animate-twinkle">
            <use href="#orn-star" />
          </svg>
          <svg class="absolute top-[45%] right-[8%] w-4 h-4 text-sky-200 animate-twinkle [animation-delay:1s]">
            <use href="#orn-star" />
          </svg>

          <div class="relative max-w-md mx-auto pt-6">
            <svg v-reveal:zoom="{ delay: 60 }" class="w-14 h-14 mx-auto mb-6 text-sky-200">
              <use href="#orn-flower" />
            </svg>
            <p v-reveal:fade-up="{ delay: 100 }"
              class="font-display italic text-lg text-sky-50/90 leading-relaxed mb-4">
              "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu
              sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan
              sayang."
            </p>
            <span v-reveal:zoom="{ delay: 220 }"
              class="font-body text-xs text-sky-200 font-semibold tracking-widest block mb-14">
              — QS. Ar-Rum: 21 —
            </span>

            <svg class="w-44 h-6 mx-auto mb-6 text-sky-300">
              <use href="#orn-divider" />
            </svg>
            <h2 v-reveal:fade-down="{ delay: 420 }" class="font-display text-2xl text-sky-200 font-semibold mb-2">Terima
              Kasih</h2>
            <div v-reveal:zoom="{ delay: 520 }">
              <p class="font-script text-6xl text-white inline-block">Urip & Riva</p>
            </div>
          </div>
        </footer>
      </main>
    </div>

    <!-- ===== TOMBOL MENGAMBANG ===== -->
    <div v-show="isOpened">
      <canvas v-show="FallingPetals_isEnabled" ref="FallingPetals_canvasRef"
        class="fixed inset-0 pointer-events-none z-30 w-full h-full"></canvas>

      <!-- Toggle Kelopak -->
      <button type="button"
        class="fixed bottom-24 md:bottom-8 left-4 md:left-8 z-40 h-10 px-4 rounded-full bg-white/95 backdrop-blur-md text-[#1F4FA8] border border-[#8DBBF2] shadow-lg shadow-blue-900/20 flex items-center gap-2 cursor-pointer transition-all duration-300 hover:scale-105 text-[11px] font-semibold"
        :class="{ 'bg-[#1F4FA8] text-white border-[#1F4FA8]': FallingPetals_isEnabled }"
        @click="FallingPetals_togglePetals">
        <span class="text-sm">❄️</span>
        <span class="hidden sm:inline">{{ FallingPetals_isEnabled ? 'Kelopak On' : 'Kelopak Off' }}</span>
      </button>

      <!-- Toggle Musik -->
      <button type="button"
        class="fixed bottom-24 md:bottom-8 right-4 md:right-8 z-40 h-10 w-10 sm:w-auto sm:px-4 rounded-full bg-[#1F4FA8] text-white border border-sky-200/50 shadow-lg shadow-blue-900/30 flex items-center justify-center sm:justify-start gap-2 cursor-pointer transition-all hover:scale-105"
        @click="MusicButton_toggleMusic">
        <div v-if="MusicButton_isPlaying" class="flex items-end gap-[2px] h-4 w-4">
          <span class="w-[2.5px] bg-white rounded-full animate-equalizer-1"></span>
          <span class="w-[2.5px] bg-white rounded-full animate-equalizer-2"></span>
          <span class="w-[2.5px] bg-white rounded-full animate-equalizer-3"></span>
          <span class="w-[2.5px] bg-white rounded-full animate-equalizer-4"></span>
        </div>
        <div v-else><i class="fa-solid fa-play text-xs"></i></div>
        <span class="hidden sm:inline text-[11px] font-semibold">{{ MusicButton_isPlaying ? 'Music On' : 'Music Off'
          }}</span>
      </button>
    </div>

    <!-- ===== NAV MOBILE (pil mengambang) ===== -->
    <nav v-if="isOpened"
      class="fixed bottom-3 left-3 right-3 z-50 md:hidden rounded-full bg-white/95 backdrop-blur-md border border-[#8DBBF2]/60 shadow-xl shadow-blue-900/25">
      <ul class="flex items-center justify-around h-16 px-2 m-0 list-none">
        <li v-for="item in MobileNav_navItems" :key="item.href" class="flex-1 text-center">
          <a :href="item.href"
            class="flex flex-col items-center justify-center text-[#8DA0BF] hover:text-[#1F4FA8] transition-colors py-1 group">
            <i :class="[item.icon, 'text-sm mb-1 group-hover:scale-125 transition-transform']"></i>
            <span class="font-body text-[9px] font-semibold">{{ item.label }}</span>
          </a>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup>
import { watch, onUnmounted, ref, computed, onMounted, reactive } from 'vue'
import AdminPanel from './components/AdminPanel.vue'
import { useMusic } from './composables/useMusic'
import { useCountdown } from './composables/useCountdown'
import { wishesApi } from './services/api'
import { useGuest } from './composables/useGuest'
import confetti from 'canvas-confetti'

const isOpened = ref(false)
const isAdminRoute = ref(false)
const { initAudio, playMusic } = useMusic()

onMounted(() => {
  if (typeof window !== 'undefined') {
    const path = window.location.pathname.toLowerCase().replace(/\/+$/, '')
    if (path === '/admin') {
      isAdminRoute.value = true
      return
    }
  }

  document.body.classList.add('no-scroll')
  initAudio('/musik.mp3?v=20261001')
})

const handleOpenInvitation = () => {
  isOpened.value = true
  document.body.classList.remove('no-scroll')
  playMusic()
}

// --- MobileNav ---
const MobileNav_navItems = [
  { href: '#home', label: 'Home', icon: 'fa-solid fa-house' },
  { href: '#mempelai', label: 'Mempelai', icon: 'fa-solid fa-heart' },
  { href: '#acara', label: 'Acara', icon: 'fa-solid fa-calendar-check' },
  { href: '#lokasi', label: 'Lokasi', icon: 'fa-solid fa-location-dot' },
  { href: '#kisah', label: 'Kisah', icon: 'fa-solid fa-book-bookmark' },
  { href: '#gift', label: 'Hadiah', icon: 'fa-solid fa-gift' },
  { href: '#ucapan', label: 'Ucapan', icon: 'fa-solid fa-comments' }
]

// --- StorySection (Kisah Bahagia) ---
const StorySection_milestones = [
  {
    step: 'Langkah Pertama',
    year: '2024',
    title: 'Awal Pertemuan',
    desc: 'Pertemuan sederhana atas izin dan takdir Allah SWT, membuka pintu perkenalan dengan niat tulus saling mengenal secara baik dan santun.',
    fullStory: 'Tak ada kebetulan dalam setiap ketetapan-Nya. Pertemuan awal kami bermula dari silaturahmi yang sederhana. Dengan niat yang baik dan restu yang tulus, kami memulai komunikasi yang santun untuk saling mengenal kepribadian, visi, dan kesamaan nilai hidup.',
    icon: 'fa-solid fa-compass'
  },
  {
    step: 'Ikatan Komitmen',
    year: '2026',
    title: 'Khitbah & Lamaran',
    desc: 'Pertemuan hangat antara dua keluarga besar. Mengikrarkan niat suci dalam prosesi lamaran untuk melangkah bersama ke jenjang pernikahan.',
    fullStory: 'Setelah melalui proses saling memahami dan berdoa memohon petunjuk (istikharah), kami memantapkan hati untuk mempertemukan kedua keluarga. Hari khitbah menjadi saksi restu orang tua dan komitmen bersama untuk menjaga diri hingga hari akad tiba.',
    icon: 'fa-solid fa-ring'
  },
  {
    step: 'Menuju Halal',
    year: '2026',
    title: 'Untaian Doa & Restu',
    desc: 'Mempersiapkan hari bahagia dengan berserah diri kepada Allah SWT serta memohon restu dan doa tulus dari kedua orang tua tercinta.',
    fullStory: 'Bulan-bulan penuh persiapan kami lalui dengan saling menguatkan doa. Mempersiapkan bekal ilmu, kesiapan lahir dan batin, serta memastikan setiap rangkaian acara bernilai ibadah dan mendatangkan keberkahan.',
    icon: 'fa-solid fa-feather-pointed'
  },
  {
    step: 'Hari Kemenangan',
    year: '29 Okt 2026',
    title: 'Walimatul \'Urs',
    desc: 'Memulai bahtera rumah tangga yang sakinah, mawaddah, warahmah.',
    fullStory: 'Hari Menyempurnakan separuh agama dan menyatukan dua insan dalam ikatan abadi yang diridhai Allah Subhanahu Wa Ta’ala. Semoga cinta kami senantiasa bertumbuh hingga ke jannah-Nya.',
    icon: 'fa-solid fa-heart'
  }
]

const StorySection_selectedStory = ref(null)

const StorySection_openStory = (story) => {
  StorySection_selectedStory.value = story
}

const StorySection_closeStory = () => {
  StorySection_selectedStory.value = null
}

// --- GiftSection ---
const GiftSection_copiedId = ref(null)

const GiftSection_copyAccount = async (number, id) => {
  try {
    await navigator.clipboard.writeText(number)
    GiftSection_copiedId.value = id
    setTimeout(() => {
      GiftSection_copiedId.value = null
    }, 2500)
  } catch (err) {
    console.error('Copy failed:', err)
  }
}

// --- MusicButton ---
const MusicButton_music = useMusic()
const MusicButton_isPlaying = MusicButton_music.isPlaying
const MusicButton_toggleMusic = MusicButton_music.toggleMusic

// --- EventSection ---
const EventSection_countdown = useCountdown('2026-10-29T08:00:00')
const EventSection_days = EventSection_countdown.days
const EventSection_hours = EventSection_countdown.hours
const EventSection_minutes = EventSection_countdown.minutes
const EventSection_seconds = EventSection_countdown.seconds
const EventSection_isFinished = EventSection_countdown.isFinished

const EventSection_formatNum = (num) => {
  return String(num).padStart(2, '0')
}

const EventSection_calendarUrl = computed(() => {
  const EventSection_title = encodeURIComponent('Pernikahan Urip & Riva')
  const EventSection_details = encodeURIComponent('Pernikahan Muhammad Urip & Riva Maghviroh - Kamis, 29 Oktober 2026')
  const EventSection_location = encodeURIComponent('Probolinggo, Jawa Timur')
  const EventSection_dates = '20261018T010000Z/20261018T130000Z'
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${EventSection_title}&dates=${EventSection_dates}&details=${EventSection_details}&location=${EventSection_location}`
})

// --- FallingPetals (kelopak biru & kilau) ---
const FallingPetals_canvasRef = ref(null)
const FallingPetals_isEnabled = ref(true)
let FallingPetals_animationFrameId = null
let FallingPetals_particles = []

class Petal {
  constructor(w, h, isFirst = false) {
    this.reset(w, h, isFirst)
  }

  reset(w, h, isFirst = false) {
    this.x = Math.random() * w
    this.y = isFirst ? Math.random() * h : -20
    this.size = Math.random() * 6 + 4
    this.widthRatio = Math.random() * 0.4 + 0.35
    this.speedY = Math.random() * 0.8 + 0.4
    this.speedX = (Math.random() - 0.5) * 0.4
    this.rotation = Math.random() * Math.PI * 2
    this.rotationSpeed = (Math.random() - 0.5) * 0.015
    this.oscillationSpeed = Math.random() * 0.02 + 0.01
    this.oscillationDistance = Math.random() * 1.5 + 0.5
    this.oscillationStep = Math.random() * Math.PI * 2
    this.opacity = Math.random() * 0.4 + 0.35
    this.isGoldSparkle = Math.random() < 0.25
  }

  update(w, h) {
    this.oscillationStep += this.oscillationSpeed
    this.x += Math.sin(this.oscillationStep) * this.oscillationDistance + this.speedX
    this.y += this.speedY
    this.rotation += this.rotationSpeed

    if (this.y > h + 20 || this.x < -30 || this.x > w + 30) {
      this.reset(w, h)
    }
  }

  draw(FallingPetals_ctx) {
    FallingPetals_ctx.save()
    FallingPetals_ctx.translate(this.x, this.y)
    FallingPetals_ctx.rotate(this.rotation)

    if (this.isGoldSparkle) {
      // Kilau biru muda
      FallingPetals_ctx.beginPath()
      FallingPetals_ctx.arc(0, 0, this.size * 0.3, 0, Math.PI * 2)
      FallingPetals_ctx.fillStyle = `rgba(96, 165, 250, ${this.opacity})`
      FallingPetals_ctx.shadowColor = 'rgba(147, 197, 253, 0.9)'
      FallingPetals_ctx.shadowBlur = 8
      FallingPetals_ctx.fill()
    } else {
      // Kelopak biru-putih
      FallingPetals_ctx.beginPath()
      const FallingPetals_rx = this.size * this.widthRatio
      const FallingPetals_ry = this.size
      FallingPetals_ctx.ellipse(0, 0, FallingPetals_rx, FallingPetals_ry, 0, 0, Math.PI * 2)
      const FallingPetals_gradient = FallingPetals_ctx.createLinearGradient(0, -FallingPetals_ry, 0, FallingPetals_ry)
      FallingPetals_gradient.addColorStop(0, `rgba(255, 255, 255, ${this.opacity + 0.2})`)
      FallingPetals_gradient.addColorStop(1, `rgba(125, 175, 240, ${this.opacity})`)
      FallingPetals_ctx.fillStyle = FallingPetals_gradient
      FallingPetals_ctx.fill()
      FallingPetals_ctx.strokeStyle = `rgba(147, 197, 253, ${this.opacity * 0.6})`
      FallingPetals_ctx.lineWidth = 0.6
      FallingPetals_ctx.stroke()
    }

    FallingPetals_ctx.restore()
  }
}

const FallingPetals_initCanvas = () => {
  const FallingPetals_canvas = FallingPetals_canvasRef.value
  if (!FallingPetals_canvas) return
  const FallingPetals_ctx = FallingPetals_canvas.getContext('2d')
  if (!FallingPetals_ctx) return

  let FallingPetals_width = (FallingPetals_canvas.width = window.innerWidth)
  let FallingPetals_height = (FallingPetals_canvas.height = window.innerHeight)

  const FallingPetals_handleResize = () => {
    if (!FallingPetals_canvasRef.value) return
    FallingPetals_width = FallingPetals_canvasRef.value.width = window.innerWidth
    FallingPetals_height = FallingPetals_canvasRef.value.height = window.innerHeight
  }
  window.addEventListener('resize', FallingPetals_handleResize)

  FallingPetals_particles = Array.from({ length: 30 }, () => new Petal(FallingPetals_width, FallingPetals_height, true))

  const FallingPetals_render = () => {
    if (!FallingPetals_isEnabled.value) {
      FallingPetals_animationFrameId = requestAnimationFrame(FallingPetals_render)
      return
    }

    FallingPetals_ctx.clearRect(0, 0, FallingPetals_width, FallingPetals_height)
    for (let FallingPetals_i = 0; FallingPetals_i < FallingPetals_particles.length; FallingPetals_i++) {
      FallingPetals_particles[FallingPetals_i].update(FallingPetals_width, FallingPetals_height)
      FallingPetals_particles[FallingPetals_i].draw(FallingPetals_ctx)
    }
    FallingPetals_animationFrameId = requestAnimationFrame(FallingPetals_render)
  }

  FallingPetals_render()
}

const FallingPetals_togglePetals = () => {
  FallingPetals_isEnabled.value = !FallingPetals_isEnabled.value
}

onMounted(() => {
  FallingPetals_initCanvas()
})

onUnmounted(() => {
  if (FallingPetals_animationFrameId) cancelAnimationFrame(FallingPetals_animationFrameId)
})


// --- CoverPage Settings ---
const CoverPage_guestName = useGuest().guestName
const CoverPage_isFading = ref(false)
const CoverPage_isClosed = ref(false)

const CoverPage_handleOpen = () => {
  CoverPage_isFading.value = true
  handleOpenInvitation()
  setTimeout(() => {
    CoverPage_isClosed.value = true
  }, 1000)
}

// --- WishesSection ---
const { guestName: WishesSection_guestName, isGuestLocked } = useGuest()
const WishesSection_wishes = ref([])
const WishesSection_totalWishes = ref(0)
const WishesSection_currentPage = ref(1)
const WishesSection_totalPages = ref(1)
const WishesSection_hasMore = ref(false)

const WishesSection_isLoading = ref(false)
const WishesSection_isLoadingMore = ref(false)
const WishesSection_isSubmitting = ref(false)
const WishesSection_successMessage = ref('')
const WishesSection_errorMessage = ref('')
const WishesSection_likedWishesSet = ref(new Set())

const WishesSection_loadLikedWishes = () => {
  try {
    const WishesSection_saved = localStorage.getItem('rz_liked_wishes')
    if (WishesSection_saved) {
      WishesSection_likedWishesSet.value = new Set(JSON.parse(WishesSection_saved))
    }
  } catch (err) {
    console.warn('Could not read liked WishesSection_wishes from localStorage:', err)
  }
}

const WishesSection_isWishLiked = (id) => {
  return WishesSection_likedWishesSet.value.has(id)
}

const WishesSection_handleLike = async (wish) => {
  if (WishesSection_isWishLiked(wish.id)) return
  try {
    wish.likes = (wish.likes || 0) + 1
    WishesSection_likedWishesSet.value.add(wish.id)
    localStorage.setItem('rz_liked_wishes', JSON.stringify([...WishesSection_likedWishesSet.value]))

    const WishesSection_res = await wishesApi.likeWish(wish.id)
    if (WishesSection_res.data && WishesSection_res.data.likes !== undefined) {
      wish.likes = WishesSection_res.data.likes
    }
  } catch (err) {
    console.error('Like failed:', err)
  }
}

const WishesSection_stats = reactive({
  total: 0,
  attendance: {
    hadir: 0,
    tidak_hadir: 0,
    masih_ragu: 0
  }
})

const WishesSection_form = reactive({
  name: (WishesSection_guestName.value && WishesSection_guestName.value !== 'Bapak/Ibu/Saudara/i') ? WishesSection_guestName.value : '',
  attendance: 'hadir',
  message: ''
})

watch(WishesSection_guestName, (newVal) => {
  if (newVal && newVal !== 'Bapak/Ibu/Saudara/i') {
    WishesSection_form.name = newVal
  }
}, { immediate: true })

const WishesSection_fireGoldConfetti = () => {
  const WishesSection_blueColors = ['#1f4fa8', '#3b82f6', '#8dbbf2', '#dceafb', '#ffffff']
  confetti({
    particleCount: 40,
    angle: 60,
    spread: 55,
    origin: { x: 0.15, y: 0.7 },
    colors: WishesSection_blueColors
  })
  confetti({
    particleCount: 40,
    angle: 120,
    spread: 55,
    origin: { x: 0.85, y: 0.7 },
    colors: WishesSection_blueColors
  })
}

const WishesSection_fetchStats = async () => {
  try {
    const WishesSection_res = await wishesApi.getCounts()
    WishesSection_stats.total = WishesSection_res.data.total
    WishesSection_stats.attendance = WishesSection_res.data.attendance
  } catch (err) { }
}

const WishesSection_fetchWishes = async (page = 1) => {
  if (page === 1) WishesSection_isLoading.value = true
  else WishesSection_isLoadingMore.value = true

  try {
    const WishesSection_res = await wishesApi.getWishes(page, 10)
    if (page === 1) WishesSection_wishes.value = WishesSection_res.data.data
    else WishesSection_wishes.value = [...WishesSection_wishes.value, ...WishesSection_res.data.data]

    WishesSection_totalWishes.value = WishesSection_res.data.total
    WishesSection_currentPage.value = WishesSection_res.data.page
    WishesSection_totalPages.value = WishesSection_res.data.total_pages
    WishesSection_hasMore.value = WishesSection_currentPage.value < WishesSection_totalPages.value
  } catch (err) {
  } finally {
    WishesSection_isLoading.value = false
    WishesSection_isLoadingMore.value = false
  }
}

const WishesSection_loadMore = () => {
  if (WishesSection_hasMore.value && !WishesSection_isLoadingMore.value) {
    WishesSection_fetchWishes(WishesSection_currentPage.value + 1)
  }
}

const WishesSection_handleSubmit = async () => {
  if (!WishesSection_form.name.trim() || !WishesSection_form.message.trim()) return

  WishesSection_isSubmitting.value = true
  WishesSection_errorMessage.value = ''
  WishesSection_successMessage.value = ''

  try {
    const WishesSection_res = await wishesApi.postWish({
      name: WishesSection_form.name.trim(),
      attendance: WishesSection_form.attendance,
      message: WishesSection_form.message.trim()
    })

    WishesSection_successMessage.value = 'Terima kasih atas doa restu Anda!'
    WishesSection_form.message = ''
    WishesSection_fireGoldConfetti()

    if (WishesSection_res.data && WishesSection_res.data.data) {
      WishesSection_wishes.value.unshift(WishesSection_res.data.data)
      WishesSection_totalWishes.value += 1
    }
    WishesSection_fetchStats()

    setTimeout(() => {
      WishesSection_successMessage.value = ''
    }, 5000)
  } catch (err) {
    WishesSection_errorMessage.value = 'Gagal mengirim ucapan. Silakan coba kembali.'
  } finally {
    WishesSection_isSubmitting.value = false
  }
}

const WishesSection_getInitials = (name) => {
  if (!name) return '?'
  const WishesSection_parts = name.trim().split(' ')
  if (WishesSection_parts.length === 1) return WishesSection_parts[0].charAt(0).toUpperCase()
  return (WishesSection_parts[0].charAt(0) + WishesSection_parts[WishesSection_parts.length - 1].charAt(0)).toUpperCase()
}

const WishesSection_formatAttendance = (val) => {
  switch (val) {
    case 'hadir': return 'Hadir'
    case 'tidak_hadir': return 'Absen'
    case 'masih_ragu': return 'Ragu'
    default: return val
  }
}

const WishesSection_getBadgeClass = (val) => {
  switch (val) {
    case 'hadir': return 'bg-emerald-50 text-emerald-700 border-emerald-200'
    case 'tidak_hadir': return 'bg-rose-50 text-rose-700 border-rose-200'
    case 'masih_ragu': return 'bg-amber-50 text-amber-700 border-amber-200'
    default: return 'bg-gray-50 text-gray-700 border-gray-200'
  }
}

const WishesSection_formatDate = (dateStr) => {
  if (!dateStr) return ''
  try {
    const WishesSection_d = new Date(dateStr)
    return WishesSection_d.toLocaleDateString('id-ID', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    }) + ' WIB'
  } catch {
    return dateStr
  }
}

onMounted(() => {
  WishesSection_loadLikedWishes()
  WishesSection_fetchWishes(1)
  WishesSection_fetchStats()
})
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Pinyon+Script&family=Jost:wght@300;400;500;600&family=Amiri:wght@700&display=swap');

html {
  scroll-behavior: smooth;
}

.font-display {
  font-family: 'Cormorant Garamond', serif;
}

.font-script {
  font-family: 'Pinyon Script', cursive;
}

.font-body {
  font-family: 'Jost', system-ui, sans-serif;
}

.font-arabic {
  font-family: 'Amiri', serif;
}

/* Pola titik halus sebagai tekstur latar */
.bg-dots {
  background-image: radial-gradient(rgba(31, 79, 168, 0.14) 1.2px, transparent 1.2px);
  background-size: 22px 22px;
}

.bg-dots-light {
  background-image: radial-gradient(rgba(255, 255, 255, 0.14) 1.2px, transparent 1.2px);
  background-size: 22px 22px;
}

/* Animasi ornamen */
@keyframes twinkle {

  0%,
  100% {
    opacity: 0.25;
    transform: scale(0.7) rotate(0deg);
  }

  50% {
    opacity: 1;
    transform: scale(1.15) rotate(45deg);
  }
}

@keyframes spin-slow {
  to {
    transform: rotate(360deg);
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(16px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-twinkle {
  animation: twinkle 3s ease-in-out infinite;
}

.animate-spin-slow {
  animation: spin-slow 40s linear infinite;
}

.animate-fade-in {
  animation: fade-in 1s ease-out both;
}

/* Equalizer musik */
@keyframes eq1 {

  0%,
  100% {
    height: 4px;
  }

  50% {
    height: 15px;
  }
}

@keyframes eq2 {

  0%,
  100% {
    height: 14px;
  }

  50% {
    height: 6px;
  }
}

@keyframes eq3 {

  0%,
  100% {
    height: 6px;
  }

  50% {
    height: 16px;
  }
}

@keyframes eq4 {

  0%,
  100% {
    height: 12px;
  }

  50% {
    height: 5px;
  }
}

.animate-equalizer-1 {
  animation: eq1 0.75s ease-in-out infinite;
}

.animate-equalizer-2 {
  animation: eq2 0.85s ease-in-out infinite 0.15s;
}

.animate-equalizer-3 {
  animation: eq3 0.65s ease-in-out infinite 0.3s;
}

.animate-equalizer-4 {
  animation: eq4 0.9s ease-in-out infinite 0.1s;
}

.no-scroll {
  overflow: hidden;
}

@media (prefers-reduced-motion: reduce) {

  .animate-twinkle,
  .animate-spin-slow,
  .animate-fade-in {
    animation: none;
  }

  html {
    scroll-behavior: auto;
  }
}
</style>