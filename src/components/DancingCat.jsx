import { useState, useEffect } from 'react'
import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'

const DancingCat = () => {
  const [isAnimating, setIsAnimating] = useState(false)

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating)
  }

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.code === 'Space' || event.key === 'Enter') {
        event.preventDefault()
        toggleAnimation()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isAnimating])

  return (
    <div className="dancing-cat-container">
      <div className={`cat-wrapper ${isAnimating ? 'dancing' : ''}`}>
        <img
          src={catSvg}
          alt="Dancing Cat"
          className="cat-image"
        />
      </div>
      <div className="controls-section">
        <button
          className="dance-button"
          onClick={toggleAnimation}
          aria-label={isAnimating ? 'Stop cat dancing animation' : 'Start cat dancing animation'}
          title="Press Space or Enter to toggle"
        >
          {isAnimating ? '🛑 Stop Dancing' : '💃 Start Dancing'}
        </button>
        <p className="keyboard-hint">
          Press <kbd>Space</kbd> or <kbd>Enter</kbd> to toggle dancing
        </p>
      </div>
    </div>
  )
}

export default DancingCat