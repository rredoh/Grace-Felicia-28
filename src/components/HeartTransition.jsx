import { useLocation } from 'react-router'
import { useEffect, useState } from 'react'
import '../HeartTransition.css'

const HeartTransition = ({ children }) => {
  const location = useLocation()
  const [previousKey, setPreviousKey] = useState(location.key)
  const [showTransition, setShowTransition] = useState(false)

  // A new route key means navigation happened (not the initial load).
  if (location.key !== previousKey) {
    setPreviousKey(location.key)
    setShowTransition(true)
  }

  useEffect(() => {
    if (!showTransition) return
    const timer = setTimeout(() => setShowTransition(false), 5000)
    return () => clearTimeout(timer)
  }, [showTransition])

  return (
    <>
      {showTransition && (
        <div className="route-loader" aria-hidden="true">
          <div className="loader-stage">
            <span className="loader-heart loader-heart--one" />
            <span className="loader-heart loader-heart--two" />

            <svg
              className="heart-loader"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="-30 0 120 120"
              version="1.1"
            >
              <g className="heart-loader__group">
                <path
                  className="heart-loader__square"
                  strokeWidth="1"
                  fill="none"
                  d="M0,30 0,90 60,90 60,30z"
                />

                <path
                  className="heart-loader__circle m--left"
                  strokeWidth="1"
                  fill="none"
                  d="M60,60 a30,30 0 0,1 -60,0 a30,30 0 0,1 60,0"
                />

                <path
                  className="heart-loader__circle m--right"
                  strokeWidth="1"
                  fill="none"
                  d="M60,60 a30,30 0 0,1 -60,0 a30,30 0 0,1 60,0"
                />

                <path
                  className="heart-loader__heartPath"
                  strokeWidth="2"
                  d="M60,30 a30,30 0 0,1 0,60 L0,90 0,30 a30,30 0 0,1 60,0"
                />
              </g>
            </svg>
          </div>
        </div>
      )}

      {children}
    </>
  )
}

export default HeartTransition
