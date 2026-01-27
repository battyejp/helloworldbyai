import { useState, useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'
import FlipCard from './FlipCard'
import './CountdownTimer.css'

/* ============================================================
 * CONFIGURABLE TARGET DATE
 * Change this to any future date/time you want to count down to.
 * Format: 'YYYY-MM-DDTHH:mm:ss' (ISO 8601)
 * ============================================================ */
const TARGET_DATE = new Date('2027-01-01T00:00:00')

/**
 * Calculates the remaining time until the target date.
 * Returns an object with days, hours, minutes, seconds, and a total (ms).
 */
function getTimeRemaining(target) {
  const total = target - new Date()

  if (total <= 0) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    total,
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60),
  }
}

/**
 * Fires a burst of confetti from a given origin point.
 */
function fireConfetti(originX, originY) {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { x: originX, y: originY },
    colors: ['#00ffff', '#ff00ff', '#3b82f6', '#facc15', '#f43f5e'],
  })
}

/**
 * Creates a firework-style effect: a single burst that fans out.
 */
function fireFirework(x, y) {
  const duration = 3000
  const end = Date.now() + duration

  const interval = setInterval(() => {
    if (Date.now() > end) {
      clearInterval(interval)
      return
    }

    confetti({
      particleCount: 30,
      startVelocity: 30,
      spread: 360,
      ticks: 60,
      origin: {
        x: x + (Math.random() - 0.5) * 0.2,
        y: y + (Math.random() - 0.5) * 0.2,
      },
      colors: ['#00ffff', '#ff00ff', '#3b82f6', '#facc15', '#f43f5e'],
      shapes: ['circle'],
      gravity: 0.8,
      scalar: 1.2,
    })
  }, 250)
}

/**
 * Runs the full celebration sequence: confetti bursts + fireworks.
 */
function runCelebration() {
  // Initial confetti bursts from left and right
  fireConfetti(0.2, 0.5)
  fireConfetti(0.8, 0.5)

  // Delayed center burst
  setTimeout(() => fireConfetti(0.5, 0.3), 400)

  // Fireworks from multiple positions
  setTimeout(() => fireFirework(0.3, 0.3), 600)
  setTimeout(() => fireFirework(0.7, 0.4), 1000)
  setTimeout(() => fireFirework(0.5, 0.2), 1400)

  // Final big burst
  setTimeout(() => {
    confetti({
      particleCount: 200,
      spread: 120,
      startVelocity: 45,
      origin: { x: 0.5, y: 0.5 },
      colors: ['#00ffff', '#ff00ff', '#3b82f6', '#facc15', '#f43f5e'],
    })
  }, 2000)
}

/**
 * CountdownTimer - Neon cyberpunk flip-clock countdown to a target date.
 * Displays days, hours, minutes, and seconds with animated flip cards.
 * Shows a "Time's Up!" celebration with confetti & fireworks on completion.
 */
function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(TARGET_DATE))
  const [isComplete, setIsComplete] = useState(
    () => getTimeRemaining(TARGET_DATE).total <= 0
  )
  const celebrationFiredRef = useRef(false)

  useEffect(() => {
    const tick = () => {
      const remaining = getTimeRemaining(TARGET_DATE)
      setTimeLeft(remaining)

      if (remaining.total <= 0 && !celebrationFiredRef.current) {
        celebrationFiredRef.current = true
        setIsComplete(true)
        runCelebration()
      }
    }

    // Update every second via interval callback (not synchronous in effect body)
    const interval = setInterval(tick, 1000)

    return () => clearInterval(interval)
  }, [])

  if (isComplete) {
    return (
      <div className="countdown-wrapper">
        <div className="countdown-complete">
          <h1 className="complete-message">Time&apos;s Up!</h1>
          <p className="complete-subtitle">The countdown has ended</p>
          <button
            className="restart-btn"
            onClick={() => {
              setIsComplete(false)
              celebrationFiredRef.current = false
            }}
          >
            Restart
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="countdown-wrapper">
      <h2 className="countdown-title">Countdown To New Year 2027</h2>
      <div className="countdown-cards">
        <FlipCard value={timeLeft.days} label="Days" />
        <span className="flip-separator">:</span>
        <FlipCard value={timeLeft.hours} label="Hours" />
        <span className="flip-separator">:</span>
        <FlipCard value={timeLeft.minutes} label="Minutes" />
        <span className="flip-separator">:</span>
        <FlipCard value={timeLeft.seconds} label="Seconds" />
      </div>
      <p className="countdown-target">
        January 1, 2027 — 00:00:00
      </p>
    </div>
  )
}

export default CountdownTimer
