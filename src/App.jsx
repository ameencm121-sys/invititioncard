import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import Envelope from './components/Envelope'
import Petals from './components/Petals'
import Reveal from './components/Reveal'
import { Bouquet, FloraDefs } from './components/Flora'
import { Flourish, Monogram, WaxSeal } from './components/Ornaments'
import NikahArch from './components/NikahArch'
import { wedding, mapsLink, mapsEmbed, googleCalendarLink, downloadICS } from './data'

const Icon = {
  calendar: (
    <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>
  ),
}

const rise = (d) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: d, duration: 1, ease: [0.22, 1, 0.36, 1] },
})

// First page: an ivory, gold-framed invitation card on burgundy velvet.
function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div className="hero-roses tr" {...rise(0.5)}>
        <Bouquet className="sway" palette="wine" />
      </motion.div>
      <motion.div className="hero-roses bl" {...rise(0.7)}>
        <Bouquet className="sway delay" palette="wine" />
      </motion.div>

      <motion.article
        className="invite-card"
        initial={{ opacity: 0, y: 40, rotate: -1.5 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="invite-inner">
          <motion.p className="bismillah" lang="ar" dir="rtl" {...rise(0.4)}>
            بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </motion.p>

          <motion.div className="ic-block" {...rise(0.6)}>
            <p className="caps">Together with their families</p>
            <Flourish />
          </motion.div>

          <h1 className="names">
            <motion.span className="name" {...rise(0.85)}>{wedding.groom}</motion.span>
            <motion.span className="and" {...rise(1.05)}>and</motion.span>
            <motion.span className="name" {...rise(1.2)}>{wedding.bride}</motion.span>
          </h1>

          <motion.div className="ic-block" {...rise(1.45)}>
            <p className="caps">
              invite you to celebrate
              <br />
              their Nikah
            </p>
            <Flourish />
            <div className="hero-date">
              <span>17</span>
              <i />
              <span>Jan</span>
              <i />
              <span>2027</span>
            </div>
            <Flourish className="flip" />
            <p className="caps day">Sunday · {wedding.timeLabel}</p>
          </motion.div>

          <motion.p className="caps venue" {...rise(1.7)}>
            {wedding.venue}
            <br />
            Manjeri
          </motion.p>
        </div>
      </motion.article>

      <motion.a
        href="#nikah"
        className="scroll-cue"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4 }}
      >
        <span />
      </motion.a>
    </section>
  )
}

function NikahSection() {
  return (
    <section className="section nikah velvet" id="nikah">
      <Petals count={8} fixed={false} />
      <Reveal className="content" y={60}>
        <NikahArch wedding={wedding} />
      </Reveal>
    </section>
  )
}

function Invitation() {
  return (
    <section className="section invite paper" id="invite">
      <Reveal>
        <p className="eyebrow">The pleasure of your company is requested</p>
        <h2 className="title">at the Nikah of</h2>
        <Flourish className="section-flourish" />
      </Reveal>

      <Reveal delay={0.15} className="mono-card">
        <Monogram a="A" b="Z" />
        <p className="mono-caption">Our Wedding</p>
      </Reveal>

      <div className="couple">
        <Reveal className="person" delay={0.1}>
          <h3>{wedding.groom}</h3>
          <p>The Groom</p>
        </Reveal>
        <Reveal className="with" delay={0.25}>
          <span>&amp;</span>
        </Reveal>
        <Reveal className="person" delay={0.4}>
          <h3>{wedding.bride}</h3>
          <p>The Bride</p>
        </Reveal>
      </div>
    </section>
  )
}

function Details() {
  const items = [
    { icon: Icon.calendar, label: 'Date', value: wedding.dateLabel },
    { icon: Icon.clock, label: 'Time', value: wedding.timeLabel, sub: 'Nikah Ceremony' },
    { icon: Icon.pin, label: 'Venue', value: wedding.venue, sub: wedding.city },
  ]
  return (
    <section className="section details velvet" id="details">
      <Petals count={10} fixed={false} />
      <div className="content">
        <Reveal>
          <p className="eyebrow light">When &amp; Where</p>
          <h2 className="title light">Wedding Details</h2>
          <Flourish className="section-flourish light" />
        </Reveal>
        <div className="cards">
          {items.map((it, i) => (
            <Reveal key={it.label} delay={i * 0.15} className="card">
              <motion.div className="card-inner" whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 260 }}>
                <div className="card-icon">{it.icon}</div>
                <span className="card-label">{it.label}</span>
                <p className="card-value">{it.value}</p>
                {it.sub && <p className="card-sub">{it.sub}</p>}
              </motion.div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.3} className="cal-buttons">
          <a className="btn gold" href={googleCalendarLink} target="_blank" rel="noreferrer">
            Add to Google Calendar
          </a>
          <button className="btn ghost" onClick={downloadICS}>
            Save to Calendar (.ics)
          </button>
        </Reveal>
      </div>
    </section>
  )
}

function Venue() {
  return (
    <section className="section venue paper" id="venue">
      <Reveal>
        <p className="eyebrow">Find your way</p>
        <h2 className="title">The Venue</h2>
        <Flourish className="section-flourish" />
      </Reveal>
      <Reveal delay={0.15} className="venue-frame">
        <Bouquet className="venue-flower tr sway" palette="wine" />
        <div className="venue-card">
          <h3>{wedding.venue}</h3>
          <p>{wedding.city}</p>
          <div className="map-wrap">
            <iframe title="Venue map" src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <a className="btn gold" href={mapsLink} target="_blank" rel="noreferrer">
            Get Directions
          </a>
        </div>
      </Reveal>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer velvet">
      <Reveal className="content">
        <WaxSeal a="A" b="Z" className="footer-seal" />
        <p className="footer-names">
          {wedding.groomShort} <em>&amp;</em> {wedding.brideShort}
        </p>
        <Flourish className="section-flourish light" />
        <p className="footer-text">Your presence and duas are the most beautiful gift to us.</p>
        <p className="hashtag">#AmeenWedsZulfa</p>
        <p className="footer-small">17 · 01 · 2027 · Manjeri</p>
      </Reveal>
    </footer>
  )
}

function ProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div className="progress" style={{ scaleX }} />
}

export default function App() {
  const [opened, setOpened] = useState(() => new URLSearchParams(window.location.search).has('open'))

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
    if (opened) window.scrollTo(0, 0)
  }, [opened])

  return (
    <>
      <FloraDefs />
      <AnimatePresence>{!opened && <Envelope key="env" onOpen={() => setOpened(true)} />}</AnimatePresence>
      {opened && (
        <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
          <ProgressBar />
          <Petals count={12} />
          <Hero />
          <NikahSection />
          <Invitation />
          <Details />
          <Venue />
          <Footer />
        </motion.main>
      )}
    </>
  )
}
