<template>
  <nav class="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-[#e8e4dc] shadow-[0_-4px_25px_rgba(0,0,0,0.05)]">
    <ul class="flex items-center justify-around h-16 px-1 m-0 list-none">
      <li v-for="item in navItems" :key="item.href" class="flex-1 text-center">
        <a 
          :href="item.href" 
          class="flex flex-col items-center justify-center text-charcoal-500 hover:text-gold-700 transition-colors py-1 group"
          :aria-label="item.label"
        >
          <i :class="[item.icon, 'text-sm group-hover:scale-110 transition-transform']"></i>
          <span class="font-cinzel text-[9px] font-semibold tracking-wider mt-1">{{ item.label }}</span>
        </a>
      </li>
    </ul>
  </nav>
</template>

<script setup>
const navItems = [
  { href: '#home', label: 'Home', icon: 'fa-solid fa-house' },
  { href: '#mempelai', label: 'Mempelai', icon: 'fa-solid fa-heart' },
  { href: '#acara', label: 'Acara', icon: 'fa-solid fa-calendar-check' },
  { href: '#lokasi', label: 'Lokasi', icon: 'fa-solid fa-location-dot' },
  { href: '#gallery', label: 'Galeri', icon: 'fa-solid fa-images' },
  { href: '#gift', label: 'Hadiah', icon: 'fa-solid fa-gift' },
  { href: '#ucapan', label: 'Ucapan', icon: 'fa-solid fa-comments' }
]
</script>
