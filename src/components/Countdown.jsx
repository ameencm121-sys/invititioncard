import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function diff(target) {
  const ms = Math.max(0, target.getTime() - Date.now())
  return {
    Days: Math.floor(ms / 86400000),
    Hours: Math.floor((ms / 3600000) % 24),
    Minutes: Math.floor((ms / 60000) % 60),
    Seconds: Math.floor((ms / 1000) % 60),
    done: ms === 0,
  }
}

export default function Countdown({ target }) {
  const [t, setT] = useState(() => diff(target))

  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  if (t.done) {
    return <p className="countdown-done">Alhamdulillah — the big day is here!</p>
  }

  return (
    <div className="countdown">
      {['Days', 'Hours', 'Minutes', 'Seconds'].map((unit) => (
        <div className="cd-cell" key={unit}>
          <div className="cd-num">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={t[unit]}
                initial={{ y: '-60%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={{ y: '60%', opacity: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                {String(t[unit]).padStart(2, '0')}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="cd-label">{unit}</span>
        </div>
      ))}
    </div>
  )
}
