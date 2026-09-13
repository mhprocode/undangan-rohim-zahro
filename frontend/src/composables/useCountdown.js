import { ref, onMounted, onUnmounted } from 'vue'

export function useCountdown(targetDateStr = '2025-10-08T07:30:00') {
  const days = ref(0)
  const hours = ref(0)
  const minutes = ref(0)
  const seconds = ref(0)
  const isFinished = ref(false)
  let timer = null

  const calculate = () => {
    const target = new Date(targetDateStr).getTime()
    const now = new Date().getTime()
    const diff = target - now

    if (diff <= 0) {
      isFinished.value = true
      days.value = 0
      hours.value = 0
      minutes.value = 0
      seconds.value = 0
      if (timer) clearInterval(timer)
      return
    }

    days.value = Math.floor(diff / (1000 * 60 * 60 * 24))
    hours.value = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    minutes.value = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    seconds.value = Math.floor((diff % (1000 * 60)) / 1000)
  }

  onMounted(() => {
    calculate()
    timer = setInterval(calculate, 1000)
  })

  onUnmounted(() => {
    if (timer) clearInterval(timer)
  })

  return {
    days,
    hours,
    minutes,
    seconds,
    isFinished
  }
}
