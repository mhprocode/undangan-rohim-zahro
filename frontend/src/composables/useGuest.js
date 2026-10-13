import { ref } from 'vue'

const guestName = ref('Bapak/Ibu/Saudara/i')
const isGuestLocked = ref(false)

const parseGuestString = (raw) => {
  if (!raw) return ''
  try {
    let decoded = decodeURIComponent(raw)
    decoded = decoded.replace(/[+_\-]/g, ' ').trim()
    if (!decoded) return ''
    return decoded.replace(/\b\w/g, (char) => char.toUpperCase())
  } catch {
    return raw.replace(/[+_\-]/g, ' ').trim()
  }
}

function initGuest() {
  if (typeof window === 'undefined') return

  const params = new URLSearchParams(window.location.search)
  const queryName = params.get('to') || params.get('nama') || params.get('u')

  if (queryName && queryName.trim()) {
    const parsed = parseGuestString(queryName)
    if (parsed) {
      guestName.value = parsed
      isGuestLocked.value = true
      return
    }
  }

  const pathname = window.location.pathname
  if (pathname && pathname !== '/') {
    const segments = pathname.replace(/^\/+|\/+$/g, '').split('/')
    const firstSegment = segments[0]

    const ignoredPaths = ['index.html', 'api', 'assets', 'galeri', 'admin']
    if (firstSegment && !ignoredPaths.includes(firstSegment.toLowerCase())) {
      const parsed = parseGuestString(firstSegment)
      if (parsed) {
        guestName.value = parsed
        isGuestLocked.value = true
      }
    }
  }
}

// Inisialisasi langsung saat modul pertama kali di-load
initGuest()

export function useGuest() {
  initGuest()
  return {
    guestName,
    isGuestLocked
  }
}
