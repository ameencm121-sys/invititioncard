import { useState } from 'react'
import { motion } from 'framer-motion'
import { wedding } from '../data'
import { Bouquet } from './Flora'
import { GoldSprig, WaxSeal } from './Ornaments'

// Opening screen: a burgundy, gold-foiled envelope with a gold wax seal.
export default function Envelope({ onOpen }) {
  const [opening, setOpening] = useState(false)

  const handleOpen = () => {
    if (opening) return
    setOpening(true)
    setTimeout(onOpen, 1900)
  }

  return (
    <motion.div
      className="envelope-screen"
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(6px)' }}
      transition={{ duration: 1, ease: 'easeInOut' }}
    >
      <motion.div
        className="env-roses tr"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Bouquet className="sway" palette="wine" />
      </motion.div>
      <motion.div
        className="env-roses bl"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Bouquet className="sway delay" palette="wine" />
      </motion.div>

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
        <span className="env-front">
          <span className="env-caption">Our Wedding</span>
        </span>
        <span className="env-flap" />
        <span className="env-sprig">
          <GoldSprig />
        </span>
        <WaxSeal a="A" b="Z" className="env-seal" />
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
