import { ref, onMounted } from 'vue'

export function useGuest() {
  const guestName = ref('Bapak/Ibu/Saudara/i')

  const parseGuestString = (raw) => {
    if (!raw) return ''
    try {
      // Decode URL encoding e.g. %20 or UTF-8 characters
      let decoded = decodeURIComponent(raw)
      
      // Replace +, _, - with spaces
      decoded = decoded.replace(/[+_\-]/g, ' ').trim()
      
      if (!decoded) return ''
      
      // Capitalize each word properly e.g. "urip a15" -> "Urip A15"
      return decoded.replace(/\b\w/g, (char) => char.toUpperCase())
    } catch {
      return raw.replace(/[+_\-]/g, ' ').trim()
    }
  }

  onMounted(() => {
    // 1. Check query parameter e.g. ?to=urip+a15 or ?to=ROHIM or ?nama=...
    const params = new URLSearchParams(window.location.search)
    const queryName = params.get('to') || params.get('nama') || params.get('u')
    
    if (queryName && queryName.trim()) {
      guestName.value = parseGuestString(queryName)
      return
    }

    // 2. Check path parameter e.g. https://rohim-zahro.kenangan.web.id/urip+a15
    const pathname = window.location.pathname
    if (pathname && pathname !== '/') {
      // Get the first path segment (ignoring leading / trailing slashes)
      const segments = pathname.replace(/^\/+|\/+$/g, '').split('/')
      const firstSegment = segments[0]

      // Filter out system / asset paths if any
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
