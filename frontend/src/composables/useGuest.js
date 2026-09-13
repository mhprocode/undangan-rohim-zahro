import { ref, onMounted } from 'vue'

export function useGuest() {
  const guestName = ref('Bapak/Ibu/Saudara/i')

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

  onMounted(() => {
    const params = new URLSearchParams(window.location.search)
    const queryName = params.get('to') || params.get('nama') || params.get('u')

    if (queryName && queryName.trim()) {
      guestName.value = parseGuestString(queryName)
      return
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
        }
      }
    }
  })

  return {
    guestName
  }
}
