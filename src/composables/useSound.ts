import type { TimerMode } from '@/types'

/**
 * Generate notification sounds using Web Audio API.
 * No external audio files needed — synthesized tones.
 */

let audioCtx: AudioContext | null = null

function getCtx(): AudioContext | null {
  if (audioCtx) return audioCtx
  try {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)()
    return audioCtx
  } catch {
    return null
  }
}

/** Play a simple chime sequence */
function playChime(frequencies: number[], duration: number, interval: number) {
  const ctx = getCtx()
  if (!ctx) return

  frequencies.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.type = 'sine'
    osc.frequency.value = freq
    gain.gain.value = 0.25
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration + i * interval)

    osc.start(ctx.currentTime + i * interval)
    osc.stop(ctx.currentTime + duration + i * interval)
  })
}

export function useSound() {
  function play(mode: TimerMode) {
    if (mode === 'work') {
      // Completion chime: ascending three-note
      playChime([523, 659, 784], 0.2, 0.18)
    } else {
      // Break over: two quick notes
      playChime([784, 988], 0.15, 0.12)
    }
  }

  return { play }
}
