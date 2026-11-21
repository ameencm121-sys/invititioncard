import { useState } from 'react'
import { motion } from 'framer-motion'
import { wedding } from '../data'
import { Bouquet, Butterfly } from './Flora'

// Opening screen: a floral-sealed envelope that opens on tap.
export default function Envelope({ onOpen }) {
  const [opening, setOpening] = useState(false)

  const handleOpen = () => {
    if (opening) return
    setOpening(true)
    setTimeout(onOpen, 1900)
  }

  const corner = (cls, palette, delay) => (
    <motion.div
      className={`env-corner ${cls}`}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <Bouquet className="sway" palette={palette} />
    </motion.div>
  )

  return (
    <motion.div
      className="envelope-screen"
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(6px)' }}
      transition={{ duration: 1, ease: 'easeInOut' }}
    >
      {corner('tl', 'blush', 0.1)}
      {corner('tr', 'peach', 0.25)}
      {corner('bl', 'mauve', 0.4)}
      {corner('br', 'blush', 0.55)}
      <Butterfly className="fly fly-1" color="#e9b1ad" />
      <Butterfly className="fly fly-2" color="#c9a467" />

      <motion.p
        className="envelope-kicker"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.9 }}
      >
        You are cordially invited
      </motion.p>

      <motion.button
        className={`envelope ${opening ? 'is-open' : ''}`}
        onClick={handleOpen}
        aria-label="Open the invitation"
        initial={{ opacity: 0, y: 50, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ delay: 0.7, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: opening ? 1 : 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="env-back" />
        <span className="env-letter">
          <span className="env-letter-small">The Wedding of</span>
          <span className="env-letter-names">
            {wedding.groomShort} <em>&amp;</em> {wedding.brideShort}
          </span>
          <span className="env-letter-date">17 · 01 · 2027</span>
        </span>
        <span className="env-front" />
        <span className="env-flap" />
        <span className="env-seal">
          <span className="seal-text">
            A<i>&amp;</i>Z
          </span>
        </span>
        <span className="env-sprig">
          <Bouquet palette="blush" />
        </span>
      </motion.button>

      <motion.p
        className="envelope-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ delay: opening ? 0 : 1.6, duration: 0.6 }}
      >
        Tap the seal to open
      </motion.p>
    </motion.div>
  )
}
