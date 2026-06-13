import { useState, useEffect, useRef } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useInView,
} from 'motion/react'
import './App.css'
import { BakeKissedLockup, BakeKissedLogo } from './Logo'

/* ── Brand easing ── */
const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

/* ── Confetti ── */
const CONFETTI = [
  { emoji: '🌸', left: '4%',  delay: 0,    dur: 7,   size: 22, sway: false },
  { emoji: '✨', left: '11%', delay: 1.2,  dur: 8,   size: 16, sway: true  },
  { emoji: '🎀', left: '18%', delay: 0.4,  dur: 6.5, size: 20, sway: false },
  { emoji: '💛', left: '26%', delay: 2.1,  dur: 9,   size: 17, sway: true  },
  { emoji: '🌷', left: '33%', delay: 0.8,  dur: 7.5, size: 20, sway: false },
  { emoji: '✦',  left: '40%', delay: 1.6,  dur: 8.2, size: 13, sway: true  },
  { emoji: '🍰', left: '47%', delay: 0.2,  dur: 6,   size: 22, sway: false },
  { emoji: '💜', left: '54%', delay: 2.8,  dur: 7.3, size: 18, sway: true  },
  { emoji: '🌈', left: '61%', delay: 1.0,  dur: 8.5, size: 20, sway: false },
  { emoji: '✨', left: '68%', delay: 3.2,  dur: 7,   size: 14, sway: true  },
  { emoji: '🎀', left: '75%', delay: 0.6,  dur: 9,   size: 18, sway: false },
  { emoji: '🌷', left: '82%', delay: 1.8,  dur: 6.5, size: 20, sway: true  },
  { emoji: '✦',  left: '89%', delay: 2.4,  dur: 8,   size: 13, sway: false },
  { emoji: '🌸', left: '95%', delay: 0.9,  dur: 7.5, size: 18, sway: true  },
  { emoji: '💛', left: '7%',  delay: 4.0,  dur: 8.2, size: 14, sway: false },
  { emoji: '🍰', left: '22%', delay: 3.5,  dur: 7,   size: 15, sway: true  },
  { emoji: '💜', left: '36%', delay: 4.5,  dur: 9,   size: 14, sway: false },
  { emoji: '🌈', left: '50%', delay: 3.8,  dur: 8.3, size: 16, sway: true  },
  { emoji: '✨', left: '64%', delay: 4.2,  dur: 7.5, size: 14, sway: false },
  { emoji: '🌸', left: '78%', delay: 3.1,  dur: 8.5, size: 18, sway: true  },
]

/* ── Gallery data — all 26 real photos ── */
type Tag = 'birthday' | 'character' | 'wedding' | 'sports' | 'milestone' | 'mom' | 'cupcakes'

interface Cake {
  src: string
  name: string
  desc: string
  tag: Tag
  tagLabel: string
}

const CAKES: Cake[] = [
  {
    src: '/cakes/cake-01.jpg',
    name: "Eros' Bluey 1st Birthday",
    desc: 'The whole Bluey family showed up for Eros — rainbow arch, teal ombre tiers, and every character from Bandit to Bingo in hand-placed fondant.',
    tag: 'character', tagLabel: 'Character',
  },
  {
    src: '/cakes/cake-02.jpg',
    name: "Avianna's Pink Butterfly 2nd Birthday",
    desc: 'Custom butterfly-themed birthday cake for Avianna\'s 2nd birthday. Every detail made to order, crafted just for her.',
    tag: 'birthday', tagLabel: 'Birthday',
  },
  {
    src: '/cakes/cake-03.jpg',
    name: 'Pink Princess Tiara Cake',
    desc: 'Vintage-style pink buttercream with scalloped ruffles and a jewelled silver tiara crown. Every little girl\'s birthday dream made edible.',
    tag: 'birthday', tagLabel: 'Birthday',
  },
  {
    src: '/cakes/cake-04.jpg',
    name: "Athena Rae's Frozen Number 10",
    desc: 'Custom Frozen-themed birthday cake for Athena Rae\'s 10th birthday. Made to order with all her favorite characters.',
    tag: 'character', tagLabel: 'Character',
  },
  {
    src: '/cakes/cake-05.jpg',
    name: "Lebron's Spider-Man Cake",
    desc: 'A bold hand-painted Spider-Man mask on cream buttercream, surrounded by action figure Spideys scaling the sides and a full NYC skyline topper.',
    tag: 'character', tagLabel: 'Character',
  },
  {
    src: '/cakes/cake-06.jpg',
    name: "Caleb's Spider-Man 5th Birthday",
    desc: 'Spider-Man figures swinging across the tiers with spider details piped across the body and a city skyline scene on top — plus the iconic gold number 5.',
    tag: 'character', tagLabel: 'Character',
  },
  {
    src: '/cakes/cake-07.jpg',
    name: '14th Birthday Teal and Gold',
    desc: 'Two-tone teal and cream with a wavy divider, gold number 14, sapphire-blue rosette piping at the base, and a cluster of teal and gold orbs.',
    tag: 'milestone', tagLabel: 'Milestone',
  },
  {
    src: '/cakes/cake-08.jpg',
    name: '36th Birthday Blue Ombre',
    desc: 'Cream-to-teal ombre with textured horizontal strokes, gold leaf splatter, and navy and teal sphere clusters framing a gold number 36.',
    tag: 'milestone', tagLabel: 'Milestone',
  },
  {
    src: '/cakes/cake-09.jpg',
    name: 'Mr & Mrs Wedding Cake',
    desc: 'An intimate celebration cake in ivory buttercream with soft watercolour blue florals, gold leaf accents, and a fresh yellow rose — topped with interlocking Mr & Mrs hearts.',
    tag: 'wedding', tagLabel: 'Wedding',
  },
  {
    src: '/cakes/cake-10.jpg',
    name: "Athena Rae's Moana Number 9",
    desc: 'A tropical number-9 cake shaped and piped with teal leaves, seashells, plumeria flowers, and Moana herself sailing in. Ocean magic on a board.',
    tag: 'character', tagLabel: 'Character',
  },
  {
    src: '/cakes/cake-11.jpg',
    name: "Jeremiah Asher's Dino Number 2",
    desc: 'A jungle number-2 covered in lush green rosettes, tropical leaves, and a whole zoo of colourful dinosaur figures roaming through the foliage.',
    tag: 'character', tagLabel: 'Character',
  },
  {
    src: '/cakes/cake-12.jpg',
    name: "Sky's Kuromi Christening",
    desc: "A moody dark purple Kuromi cake glittering with gold stars and purple acrylic toppers — paired with two boxes of lavender rosette cupcakes for the full dessert table.",
    tag: 'cupcakes', tagLabel: 'Cake + Cupcakes',
  },
  {
    src: '/cakes/cake-13.jpg',
    name: "Lightning McQueen Cars Set",
    desc: 'Full racing package: a checkered-flag McQueen birthday cake topped with the Cars logo and a silver number 3, plus a dozen white pearl cupcakes in teal cases.',
    tag: 'cupcakes', tagLabel: 'Cake + Cupcakes',
  },
  {
    src: '/cakes/cake-14.jpg',
    name: "Kyler Jhay's Raiders Birthday Set",
    desc: 'Three-piece Raiders set: a drip cake with the official Raiders shield, a matching sheet cake with character toppers, and a box of silver-and-white rosette cupcakes.',
    tag: 'sports', tagLabel: 'Sports',
  },
  {
    src: '/cakes/cake-15.jpg',
    name: "Saxton's 29th Pink Heart Cake",
    desc: 'A coquette-style pink hat-box cake with red satin ribbon bows, scalloped buttercream piping top and bottom, and a hand-piped heart detail.',
    tag: 'birthday', tagLabel: 'Birthday',
  },
  {
    src: '/cakes/cake-16.jpg',
    name: 'Best Mom Floral Sheet Cake',
    desc: 'A classic square sheet cake framed in pink and white rosettes with meringue kisses, gold pearl sprinkles, and a gold "best Mom" calligraphy plaque at the centre.',
    tag: 'mom', tagLabel: "Mother's Day",
  },
  {
    src: '/cakes/cake-17.jpg',
    name: "Brian's Butterfly 1st Birthday",
    desc: 'Ivory buttercream base adorned with pink and gold butterfly wafer toppers, silver chrome hearts, and a glitter crown number 1 — elegant for a first milestone.',
    tag: 'birthday', tagLabel: 'Birthday',
  },
  {
    src: '/cakes/cake-18.jpg',
    name: "Brian's Full Birthday Set",
    desc: "The complete dessert table view: Brian's butterfly birthday cake alongside two trays of pink and white swirl cupcakes dusted in gold.",
    tag: 'cupcakes', tagLabel: 'Cake + Cupcakes',
  },
  {
    src: '/cakes/cake-19.jpg',
    name: "Saxton's Birthday Set",
    desc: "Saxton's pink heart cake paired with a dozen blush rosette cupcakes — the full package for a stylish celebration dessert table.",
    tag: 'cupcakes', tagLabel: 'Cake + Cupcakes',
  },
  {
    src: '/cakes/cake-20.jpg',
    name: 'Custom Celebration Cake',
    desc: 'Made to order, made with love. Every detail tailored to you.',
    tag: 'birthday', tagLabel: 'Birthday',
  },
  {
    src: '/cakes/cake-21.jpg',
    name: 'Custom Celebration Cake',
    desc: 'Made to order, made with love. Every detail tailored to you.',
    tag: 'birthday', tagLabel: 'Birthday',
  },
  {
    src: '/cakes/cake-22.jpg',
    name: 'Custom Celebration Cake',
    desc: 'Made to order, made with love. Every detail tailored to you.',
    tag: 'birthday', tagLabel: 'Birthday',
  },
  {
    src: '/cakes/cake-23.jpg',
    name: 'Custom Celebration Cake',
    desc: 'Made to order, made with love. Every detail tailored to you.',
    tag: 'birthday', tagLabel: 'Birthday',
  },
  {
    src: '/cakes/cake-24.jpg',
    name: 'Custom Celebration Cake',
    desc: 'Made to order, made with love. Every detail tailored to you.',
    tag: 'birthday', tagLabel: 'Birthday',
  },
  {
    src: '/cakes/cake-25.jpg',
    name: 'Custom Celebration Cake',
    desc: 'Made to order, made with love. Every detail tailored to you.',
    tag: 'birthday', tagLabel: 'Birthday',
  },
  {
    src: '/cakes/cake-26.jpg',
    name: "Mother's Day Collection",
    desc: 'Behind the scenes: a full batch of Best Mom cakes packed in gold window boxes, baked fresh and ready for delivery on the most special Sunday of the year.',
    tag: 'mom', tagLabel: "Mother's Day",
  },
]

/* ──────────────── NAVBAR ──────────────── */
function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <div className="navbar__brand">
          <BakeKissedLogo size={34} />
          <span className="navbar__logo">Bake Kissed</span>
        </div>
        <motion.a
          href="#order"
          className="navbar__cta"
          whileHover={{ scale: 1.05, y: -1 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        >
          Order a cake ✦
        </motion.a>
      </div>
    </nav>
  )
}

/* ──────────────── HERO ──────────────── */
function Hero() {
  return (
    <section className="hero">
      <div className="hero__confetti" aria-hidden="true">
        {CONFETTI.map((c, i) => (
          <span
            key={i}
            className={`confetti-piece${c.sway ? ' confetti-piece--sway' : ''}`}
            style={{
              left: c.left,
              animationDelay: `${c.delay}s`,
              animationDuration: `${c.dur}s`,
              fontSize: `${c.size}px`,
            }}
          >
            {c.emoji}
          </span>
        ))}
      </div>

      <div className="hero__content">
        <motion.div
          className="hero__logo-wrap"
          initial={{ opacity: 0, y: 36, scale: 0.93 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.0, ease: EXPO }}
        >
          <BakeKissedLockup size={136} />
        </motion.div>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.22, ease: EXPO }}
        >
          Every cake tells<span className="hero__title--shimmer"> a story</span>
        </motion.h1>

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: EXPO }}
        >
          Custom cakes crafted to match your vision. From princess tiers to character
          showstoppers, made with love in Quezon City.
        </motion.p>

        <motion.a
          href="mailto:kristerblauta@gmail.com"
          className="hero__btn"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.62, ease: EXPO }}
          whileHover={{ scale: 1.06, y: -3 }}
          whileTap={{ scale: 0.97 }}
        >
          Let's bake something magical ✦
        </motion.a>
      </div>
    </section>
  )
}

/* ──────────────── GALLERY ──────────────── */
function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null)

  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.6 })

  const open  = (i: number) => setLightbox(i)
  const close = () => setLightbox(null)
  const prev  = () => setLightbox(i => i !== null ? (i - 1 + CAKES.length) % CAKES.length : null)
  const next  = () => setLightbox(i => i !== null ? (i + 1) % CAKES.length : null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape')     close()
      if (e.key === 'ArrowLeft')  prev()
      if (e.key === 'ArrowRight') next()
    }
    if (lightbox !== null) {
      window.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox])

  const titleWords = ['Creations', 'worth', 'celebrating']

  return (
    <section className="gallery" id="gallery">

      {/* Dramatic stage curtain reveal */}
      <motion.div
        className="gallery__curtain"
        initial={{ scaleY: 1 }}
        whileInView={{ scaleY: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Ambient spotlight */}
      <motion.div
        className="gallery__spotlight"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.8, delay: 0.6 }}
      />

      {/* Header — dramatic staggered word reveal */}
      <div className="gallery__header" ref={headerRef}>
        <motion.span
          className="gallery__eyebrow"
          initial={{ opacity: 0, letterSpacing: '0.5em' }}
          animate={headerInView ? { opacity: 1, letterSpacing: '0.2em' } : {}}
          transition={{ duration: 1.0, ease: EXPO }}
        >
          The portfolio ✦
        </motion.span>

        <h2 className="gallery__title" aria-label="Creations worth celebrating">
          {titleWords.map((word, i) => (
            <span key={word} className="gallery__title-word">
              <motion.span
                style={{ display: 'inline-block' }}
                initial={{ opacity: 0, y: 60, rotateX: -40 }}
                animate={headerInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.13, ease: EXPO }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>

        {/* Gold divider line that extends on reveal */}
        <motion.div
          className="gallery__divider"
          initial={{ scaleX: 0 }}
          animate={headerInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.7, ease: EXPO }}
        />

        <motion.p
          className="gallery__subtitle"
          initial={{ opacity: 0, y: 16 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.85, ease: EXPO }}
        >
          Each piece is one of a kind — scroll through the magic.
        </motion.p>
      </div>

      {/* Masonry grid */}
      <div className="gallery__masonry">
        {CAKES.map((cake, i) => (
          <motion.div
            key={i}
            className="gallery__frame"
            initial={{ opacity: 0, y: 70, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.06 }}
            transition={{ duration: 0.75, delay: (i % 4) * 0.1, ease: EXPO }}
          >
            <button
              className="gallery__card"
              onClick={() => open(i)}
              aria-label={`View ${cake.name}`}
              type="button"
            >
              <img
                src={cake.src}
                alt={cake.name}
                loading="lazy"
                decoding="async"
              />
              <span className={`gallery__tag gallery__tag--${cake.tag}`}>
                {cake.tagLabel}
              </span>
              <div className="gallery__info">
                <p className="gallery__info-name">{cake.name}</p>
                <p className="gallery__info-desc">{cake.desc}</p>
                <span className="gallery__info-view">✦ View full photo</span>
              </div>
            </button>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Photo lightbox"
          >
            <button className="lightbox__close" onClick={close} aria-label="Close">✕</button>
            <button
              className="lightbox__prev"
              onClick={(e) => { e.stopPropagation(); prev() }}
              aria-label="Previous photo"
              type="button"
            >‹</button>
            <AnimatePresence mode="wait">
              <motion.div
                key={lightbox}
                className="lightbox__img-wrap"
                initial={{ opacity: 0, scale: 0.93 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.26, ease: EXPO }}
                onClick={(e) => e.stopPropagation()}
              >
                <img src={CAKES[lightbox].src} alt={CAKES[lightbox].name} />
                <p className="lightbox__caption">{CAKES[lightbox].name}</p>
                <p className="lightbox__caption-desc">{CAKES[lightbox].desc}</p>
              </motion.div>
            </AnimatePresence>
            <button
              className="lightbox__next"
              onClick={(e) => { e.stopPropagation(); next() }}
              aria-label="Next photo"
              type="button"
            >›</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/* ──────────────── ORDER FORM ──────────────── */
type FormStatus = 'idle' | 'sending' | 'success' | 'error'

function OrderForm() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [fields, setFields] = useState({
    name: '', email: '', phone: '', occasion: '', date: '', vision: '', budget: '',
  })

  const set = (k: keyof typeof fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFields(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields),
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section className="order-form" id="order" ref={sectionRef}>
      <motion.div
        className="order-form__inner"
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: EXPO }}
      >
        <div className="order-form__header">
          <span className="order-form__eyebrow">Custom orders ✦</span>
          <h2 className="order-form__title">Let's bake your dream</h2>
          <p className="order-form__sub">
            Fill in the details below and Krister will get back to you within 24 hours.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success"
              className="order-form__success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EXPO }}
            >
              <span className="order-form__success-icon">🎂</span>
              <h3>Order received!</h3>
              <p>Krister will reach out to you soon. Can't wait to bake something beautiful for you.</p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              className="order-form__form"
              onSubmit={handleSubmit}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="order-form__row">
                <div className="order-form__field">
                  <label htmlFor="of-name">Your name</label>
                  <input id="of-name" type="text" placeholder="e.g. Maria Santos" required value={fields.name} onChange={set('name')} />
                </div>
                <div className="order-form__field">
                  <label htmlFor="of-email">Email address</label>
                  <input id="of-email" type="email" placeholder="you@email.com" required value={fields.email} onChange={set('email')} />
                </div>
              </div>

              <div className="order-form__row">
                <div className="order-form__field">
                  <label htmlFor="of-phone">Phone / Viber <span>(optional)</span></label>
                  <input id="of-phone" type="tel" placeholder="+63 9XX XXX XXXX" value={fields.phone} onChange={set('phone')} />
                </div>
                <div className="order-form__field">
                  <label htmlFor="of-occasion">Occasion</label>
                  <select id="of-occasion" required value={fields.occasion} onChange={set('occasion')}>
                    <option value="" disabled>Select one...</option>
                    <option>Birthday</option>
                    <option>Wedding</option>
                    <option>Christening / Baptism</option>
                    <option>Anniversary</option>
                    <option>Mother's Day</option>
                    <option>Graduation</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="order-form__row">
                <div className="order-form__field">
                  <label htmlFor="of-date">Event date</label>
                  <input id="of-date" type="date" required value={fields.date} onChange={set('date')} />
                </div>
                <div className="order-form__field">
                  <label htmlFor="of-budget">Budget range</label>
                  <select id="of-budget" value={fields.budget} onChange={set('budget')}>
                    <option value="" disabled>Select range...</option>
                    <option>Under ₱1,500</option>
                    <option>₱1,500 – ₱3,000</option>
                    <option>₱3,000 – ₱5,000</option>
                    <option>₱5,000 – ₱10,000</option>
                    <option>₱10,000+</option>
                  </select>
                </div>
              </div>

              <div className="order-form__field order-form__field--full">
                <label htmlFor="of-vision">Tell Krister your vision</label>
                <textarea
                  id="of-vision"
                  rows={4}
                  placeholder="Describe your dream cake — theme, colors, characters, number of tiers, anything you love..."
                  required
                  value={fields.vision}
                  onChange={set('vision')}
                />
              </div>

              {status === 'error' && (
                <p className="order-form__error">Something went wrong. Email kristerblauta@gmail.com or call 0926 083 8990</p>
              )}

              <motion.button
                type="submit"
                className="order-form__submit"
                disabled={status === 'sending'}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              >
                {status === 'sending' ? 'Sending...' : 'Send my order request ✦'}
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

/* ──────────────── ABOUT ──────────────── */
function About() {
  return (
    <section className="about">
      <div className="about__inner">
        <motion.div
          className="about__img-wrap"
          initial={{ opacity: 0, x: -44 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: EXPO }}
        >
          <img
            src="/krister.jpg"
            alt="Krister Blauta, baker and cake artist"
            className="about__img"
          />
          <div className="about__img-badge">✦ Made with love</div>
        </motion.div>

        <motion.div
          className="about__text"
          initial={{ opacity: 0, x: 44 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.14, ease: EXPO }}
        >
          <h2 className="about__title">Hi, I'm Krister</h2>
          <p>
            Every cake I make starts with one question:{' '}
            <em>what would make this moment unforgettable?</em>{' '}
            Whether it's a princess tier dripping in silver pearls, a Bluey birthday
            showstopper, or a Mother's Day floral sheet cake, I pour the same heart
            into every single order.
          </p>
          <p>
            Based in Quezon City, I take custom orders for birthdays, christenings,
            and everything in between. No template cakes here, only yours, only you.
          </p>
          <motion.a
            href="mailto:kristerblauta@gmail.com"
            className="about__cta"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
          >
            Order a cake ✦
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

/* ──────────────── ORDER BANNER ──────────────── */
function OrderBanner() {
  return (
    <section className="order-banner">
      <div className="order-banner__deco" aria-hidden="true">
        {['🍰','✨','🎀','💛','🌸','✦','💜','🌈','✨','🎀'].map((c, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.38}s` }}>{c}</span>
        ))}
      </div>
      <motion.div
        className="order-banner__content"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: EXPO }}
      >
        <h2>Ready to order your dream cake?</h2>
        <p>Send Krister a message and let's bring your vision to life.</p>
        <motion.a
          href="mailto:kristerblauta@gmail.com"
          className="order-banner__btn"
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 380, damping: 22 }}
        >
          Order your dream cake
        </motion.a>
      </motion.div>
    </section>
  )
}

/* ──────────────── FOOTER ──────────────── */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__logo-wrap">
        <BakeKissedLogo size={56} />
      </div>
      <p className="footer__wordmark">Bake Kissed</p>
      <p className="footer__byline">by Krister Blauta</p>
      <p className="footer__tagline">Handcrafted celebration cakes · Quezon City, Philippines</p>
      <a href="mailto:kristerblauta@gmail.com" className="footer__email">
        kristerblauta@gmail.com
      </a>
      <a href="tel:+639260838990" className="footer__phone">
        0926 083 8990
      </a>
      <p className="footer__copy">
        © {new Date().getFullYear()} Krister Blauta. All rights reserved.
      </p>
    </footer>
  )
}

/* ──────────────── APP ──────────────── */
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Gallery />
      <About />
      <OrderForm />
      <OrderBanner />
      <Footer />
    </>
  )
}
