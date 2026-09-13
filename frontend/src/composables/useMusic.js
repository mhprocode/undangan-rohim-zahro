import { ref } from 'vue'

const isPlaying = ref(false)
let audioElement = null

export function useMusic() {
  const initAudio = (src = '/musik.mp3') => {
    if (!audioElement) {
      audioElement = new Audio(src)
      audioElement.loop = true
      audioElement.preload = 'auto'
      
      audioElement.addEventListener('play', () => {
        isPlaying.value = true
      })
      audioElement.addEventListener('pause', () => {
        isPlaying.value = false
      })
    }
  }

  const playMusic = async () => {
    if (!audioElement) initAudio()
    try {
      await audioElement.play()
      isPlaying.value = true
    } catch (err) {
      console.warn('Autoplay prevented by browser:', err)
      isPlaying.value = false
    }
  }

  const pauseMusic = () => {
    if (audioElement) {
      audioElement.pause()
      isPlaying.value = false
    }
  }

  const toggleMusic = () => {
    if (isPlaying.value) {
      pauseMusic()
    } else {
      playMusic()
    }
  }

  return {
    isPlaying,
    initAudio,
    playMusic,
    pauseMusic,
    toggleMusic
  }
}
