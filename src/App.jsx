import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion'
import Envelope from './components/Envelope'
import Petals from './components/Petals'
import Reveal from './components/Reveal'
import Countdown from './components/Countdown'
import { Bouquet, Butterfly, Divider, FloraDefs, FloralArch, Garland, Rings, Wreath } from './components/Flora'
import { wedding, mapsLink, mapsEmbed, googleCalendarLink, downloadICS, rsvpPhone } from './data'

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

function GardenHills() {
  return (
    <svg className="hills" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 170 C 200 110 380 150 560 130 C 760 108 900 160 1100 130 C 1260 108 1360 140 1440 128 V320 H0Z" fill="#cfdac3" />
      <path d="M0 220 C 160 180 300 210 460 196 C 640 180 780 226 980 204 C 1160 186 1300 214 1440 200 V320 H0Z" fill="#a9ba98" />
      <path d="M0 268 C 200 240 360 262 560 252 C 760 242 940 272 1140 258 C 1280 250 1380 262 1440 256 V320 H0Z" fill="#7f9773" />
      {Array.from({ length: 40 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 37 + (i % 3) * 13) % 1440}
          cy={232 + ((i * 17) % 60)}
          r={2.5 + (i % 3)}
          fill={['#fbe3df', '#fff', '#f2c0b9', '#fbeacb'][i % 4]}
        />
      ))}
    </svg>
  )
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const archY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const hillsY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])
  const cornersY = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0.2])

  const rise = (d) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: d, duration: 1.1, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section className="hero" ref={ref} id="home">
      <div className="sun" />
      <motion.div className="hills-wrap" style={{ y: hillsY }}>
        <GardenHills />
      </motion.div>

      <motion.div className="hero-corner tl" style={{ y: cornersY }} {...rise(0.2)}>
        <Bouquet className="sway" palette="blush" />
      </motion.div>
      <motion.div className="hero-corner tr" style={{ y: cornersY }} {...rise(0.35)}>
        <Bouquet className="sway delay" palette="peach" />
      </motion.div>

      <Butterfly className="fly fly-1" color="#eab4ae" />
      <Butterfly className="fly fly-2" color="#d8b67a" />
      <Butterfly className="fly fly-3" color="#c7a0b5" />

      <motion.p className="bismillah" lang="ar" dir="rtl" {...rise(0.3)}>
        بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
      </motion.p>

      <motion.div className="arch-wrap" style={{ y: archY, opacity: fade }}>
        <motion.div
          className="arch-art"
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <FloralArch />
        </motion.div>

        <div className="arch-content">
          <motion.p className="eyebrow" {...rise(0.8)}>
            Together with their families
          </motion.p>
          <motion.h1 className="names" {...rise(1)}>
            <span className="name">{wedding.groom}</span>
            <motion.span
              className="amp"
              initial={{ scale: 0, rotate: -120 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 1.5, type: 'spring', stiffness: 110, damping: 11 }}
            >
              &amp;
            </motion.span>
            <span className="name">{wedding.bride}</span>
          </motion.h1>
          <motion.div {...rise(1.3)}>
            <p className="hero-sub">request the honour of your presence</p>
            <div className="hero-date">
              <span>Sunday</span>
              <strong>17</strong>
              <span>Jan 2027</span>
            </div>
            <p className="hero-venue">{wedding.venue}, Manjeri</p>
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#invite"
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

function Invitation() {
  return (
    <section className="section invite paper" id="invite">
      <Garland className="top" lights={false} />
      <Reveal>
        <Rings className="rings" />
        <p className="eyebrow">The pleasure of your company is requested</p>
        <h2 className="title">at the Nikah of</h2>
      </Reveal>

      <div className="couple">
        <Reveal className="person" delay={0.1}>
          <div className="portrait">
            <Wreath className="wreath" palette="blush" />
            <div className="portrait-inner">
              <span>A</span>
            </div>
          </div>
          <h3>{wedding.groom}</h3>
          <p>The Groom</p>
        </Reveal>

        <Reveal className="with" delay={0.25}>
          <span>with</span>
        </Reveal>

        <Reveal className="person" delay={0.4}>
          <div className="portrait">
            <Wreath className="wreath flip" palette="mauve" />
            <div className="portrait-inner">
              <span>Z</span>
            </div>
          </div>
          <h3>{wedding.bride}</h3>
          <p>The Bride</p>
        </Reveal>
      </div>

      <Reveal delay={0.2} className="verse">
        <Bouquet className="verse-flower l sway" palette="blush" />
        <Bouquet className="verse-flower r sway delay" palette="peach" />
        <p className="verse-ar" lang="ar" dir="rtl">
          وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
        </p>
        <p className="verse-en">
          “And among His signs is that He created for you mates from among yourselves, that you may dwell in
          tranquillity with them, and He has put love and mercy between your hearts.”
        </p>
        <span className="verse-ref">Surah Ar-Rum · 30:21</span>
      </Reveal>
    </section>
  )
}

function CountdownSection() {
  return (
    <section className="section countdown-section">
      <Garland className="top" lights palette="peach" />
      <Petals count={10} fixed={false} />
      <Bouquet className="side-flower l sway" palette="blush" />
      <Bouquet className="side-flower r sway delay" palette="mauve" />
      <div className="content">
        <Reveal>
          <p className="eyebrow light">Counting down to forever</p>
          <h2 className="title light">Save the Date</h2>
          <Divider />
        </Reveal>
        <Reveal delay={0.2}>
          <Countdown target={wedding.date} />
        </Reveal>
        <Reveal delay={0.35} className="cal-buttons">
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

function Details() {
  const items = [
    { icon: Icon.calendar, label: 'Date', value: wedding.dateLabel, palette: 'blush' },
    { icon: Icon.clock, label: 'Time', value: `${wedding.timeLabel} onwards`, sub: 'Nikah Ceremony', palette: 'peach' },
    { icon: Icon.pin, label: 'Venue', value: wedding.venue, sub: wedding.city, palette: 'mauve' },
  ]
  return (
    <section className="section details paper" id="details">
      <Reveal>
        <p className="eyebrow">When &amp; Where</p>
        <h2 className="title">Wedding Details</h2>
        <Divider />
      </Reveal>
      <div className="cards">
        {items.map((it, i) => (
          <Reveal key={it.label} delay={i * 0.15} className="card">
            <motion.div className="card-inner" whileHover={{ y: -10 }} transition={{ type: 'spring', stiffness: 260 }}>
              <Bouquet className="card-flower sway" palette={it.palette} />
              <div className="card-icon">{it.icon}</div>
              <span className="card-label">{it.label}</span>
              <p className="card-value">{it.value}</p>
              {it.sub && <p className="card-sub">{it.sub}</p>}
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Venue() {
  return (
    <section className="section venue" id="venue">
      <Reveal>
        <p className="eyebrow">Find your way</p>
        <h2 className="title">The Venue</h2>
        <Divider />
      </Reveal>
      <Reveal delay={0.15} className="venue-frame">
        <Bouquet className="venue-flower tl sway" palette="blush" />
        <Bouquet className="venue-flower br sway delay" palette="mauve" />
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

function Wishes() {
  const [form, setForm] = useState({ name: '', guests: '1', attending: 'yes', message: '' })
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const text =
      `Assalamu Alaikum! RSVP for ${wedding.groomShort} & ${wedding.brideShort}'s wedding\n\n` +
      `Name: ${form.name}\n` +
      `Attending: ${form.attending === 'yes' ? 'Yes, in shaa Allah' : 'Sorry, unable to attend'}\n` +
      (form.attending === 'yes' ? `Guests: ${form.guests}\n` : '') +
      (form.message ? `\nWishes: ${form.message}` : '')
    window.open(`https://wa.me/${rsvpPhone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    setSent(true)
  }

  return (
    <section className="section wishes" id="rsvp">
      <Petals count={8} fixed={false} />
      <Bouquet className="side-flower l sway" palette="peach" />
      <Bouquet className="side-flower r sway delay" palette="blush" />
      <div className="content">
        <Reveal>
          <p className="eyebrow">Kindly respond</p>
          <h2 className="title">RSVP &amp; Wishes</h2>
          <Divider />
        </Reveal>

        <Reveal delay={0.15} className="form-wrap">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="thanks" className="thanks" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                <span className="thanks-heart">♥</span>
                <h3>JazakAllahu Khairan, {form.name.split(' ')[0] || 'friend'}!</h3>
                <p>Your response is ready in WhatsApp. Just tap send.</p>
                <button className="btn ghost dark" onClick={() => setSent(false)}>
                  Edit response
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <label>
                  <span>Your name</span>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
                </label>

                <div className="toggle">
                  {[
                    ['yes', 'Joyfully attending'],
                    ['no', 'Regretfully decline'],
                  ].map(([v, l]) => (
                    <button type="button" key={v} className={form.attending === v ? 'active' : ''} onClick={() => setForm({ ...form, attending: v })}>
                      {l}
                    </button>
                  ))}
                </div>

                {form.attending === 'yes' && (
                  <label>
                    <span>Number of guests</span>
                    <select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })}>
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n}>{n}</option>
                      ))}
                    </select>
                  </label>
                )}

                <label>
                  <span>Wishes for the couple</span>
                  <textarea rows="3" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Write a dua or a warm message…" />
                </label>

                <button className="btn gold full" type="submit">
                  Send via WhatsApp
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <Garland className="top" lights palette="blush" />
      <Reveal className="content">
        <Bouquet className="footer-bouquet sway" palette="blush" />
        <p className="footer-names">
          {wedding.groomShort} <em>&amp;</em> {wedding.brideShort}
        </p>
        <Divider />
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
  const [opened, setOpened] = useState(() => new URLSearchParams(location.search).has('open'))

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
          <Petals count={16} />
          <Hero />
          <Invitation />
          <CountdownSection />
          <Details />
          <Venue />
          <Wishes />
          <Footer />
        </motion.main>
      )}
    </>
  )
}
