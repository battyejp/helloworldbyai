import { useState } from 'react'
import './FlipCard.css'

/**
 * FlipCard - A single flip-clock digit card with a retro flip animation.
 * Displays a number (0-padded) and animates when the value changes.
 *
 * Uses React's state-from-props pattern to detect value changes
 * and trigger a CSS-driven flip animation without side effects.
 *
 * Props:
 *   - value: The current numeric value to display
 *   - label: The label text below the card (e.g., "Days", "Hours")
 */
function FlipCard({ value, label }) {
  const [flipData, setFlipData] = useState({
    currentValue: value,
    prevValue: value,
    flipKey: 0,
  })

  // React pattern: derive state from props during render
  // See: https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  if (value !== flipData.currentValue) {
    setFlipData({
      currentValue: value,
      prevValue: flipData.currentValue,
      flipKey: flipData.flipKey + 1,
    })
  }

  const currentText = String(value).padStart(2, '0')
  const prevText = String(flipData.prevValue).padStart(2, '0')

  return (
    <div className="flip-card-container">
      <div className="flip-card">
        {/* Static top half - shows new value behind the flap */}
        <div className="flip-card-top">
          <span>{currentText}</span>
        </div>

        {/* Static bottom half - shows new value */}
        <div className="flip-card-bottom">
          <span>{currentText}</span>
        </div>

        {/* Animated top flap - folds down from previous value */}
        <div
          className="flip-card-flip-top"
          key={`top-${flipData.flipKey}`}
        >
          <span>{prevText}</span>
        </div>

        {/* Animated bottom flap - unfolds to reveal new value */}
        <div
          className="flip-card-flip-bottom"
          key={`bottom-${flipData.flipKey}`}
        >
          <span>{currentText}</span>
        </div>
      </div>
      <span className="flip-card-label">{label}</span>
    </div>
  )
}

export default FlipCard
