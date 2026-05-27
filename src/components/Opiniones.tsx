import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, useMotionValue, animate, type Transition } from 'framer-motion'

// ─── Types ────────────────────────────────────────────────────────────────────

interface OpinionesCardProps {
  user: string
  role: string
  stars: number
  message: string
  avatarInitials: string
  accentColor?: string
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const reviews: OpinionesCardProps[] = [
  {
    user: 'Renato Herrera',
    role: 'Miembro desde 2023',
    stars: 5,
    message:
      'Increíble experiencia, 100% recomendada para los nuevos usuarios. También recomiendo visitar las instalaciones físicas de Nebula, absolutamente increíbles.',
    avatarInitials: 'RH',
    accentColor: '#F85501',
  },
  {
    user: 'Valentina Cruz',
    role: 'Atleta Premium',
    stars: 5,
    message:
      'El mejor gimnasio al que he asistido. Los entrenadores son top y la plataforma digital complementa perfectamente el entrenamiento presencial.',
    avatarInitials: 'VC',
    accentColor: '#7C3AED',
  },
  {
    user: 'Marcos Ibáñez',
    role: 'Miembro Élite',
    stars: 5,
    message:
      'En seis meses logré resultados que nunca imaginé. El sistema de seguimiento y los planes personalizados hacen toda la diferencia.',
    avatarInitials: 'MI',
    accentColor: '#0EA5E9',
  },
  {
    user: 'Sofía Montoya',
    role: 'Miembro desde 2024',
    stars: 5,
    message:
      'La app es increíblemente intuitiva y los planes se adaptan a mi ritmo de vida. ¡Totalmente recomendada para quien quiere un cambio real!',
    avatarInitials: 'SM',
    accentColor: '#10B981',
  },
  {
    user: 'Diego Fuentes',
    role: 'Atleta de Fuerza',
    stars: 5,
    message:
      'Nunca pensé que iba a encontrar un programa tan completo. Las rutinas de fuerza están perfectamente estructuradas y los resultados hablan solos.',
    avatarInitials: 'DF',
    accentColor: '#F59E0B',
  },
  {
    user: 'Camila Ríos',
    role: 'Miembro Estrella',
    stars: 5,
    message:
      'Llegué sin saber nada de entrenamiento y hoy soy una persona completamente diferente. El acompañamiento de los coaches es excepcional.',
    avatarInitials: 'CR',
    accentColor: '#EC4899',
  },
  {
    user: 'Alejandro Mora',
    role: 'Miembro desde 2022',
    stars: 5,
    message:
      'Llevo tres años entrenando con Nebula y nunca me han decepcionado. La comunidad que se forma aquí es algo único. Muy recomendado.',
    avatarInitials: 'AM',
    accentColor: '#14B8A6',
  },
  {
    user: 'Isabella Torres',
    role: 'Atleta Funcional',
    stars: 5,
    message:
      'El seguimiento nutricional junto con los entrenamientos me cambió la vida. Bajé 12 kg en cuatro meses sin perder músculo. Increíble plataforma.',
    avatarInitials: 'IT',
    accentColor: '#8B5CF6',
  },
  {
    user: 'Sebastián Vega',
    role: 'Miembro Premium',
    stars: 5,
    message:
      'La experiencia en las instalaciones físicas supera cualquier expectativa. Equipos de primer nivel y un ambiente que te motiva desde que entras.',
    avatarInitials: 'SV',
    accentColor: '#F85501',
  },
]

// ─── Constants ────────────────────────────────────────────────────────────────

const CARD_W  = 340
const CARD_GAP = 24
const SIDE_PAD = 80

/** Pixel offset for card at position `idx` in the extended array */
const getX = (idx: number) => SIDE_PAD - idx * (CARD_W + CARD_GAP)

// ─── Helpers ──────────────────────────────────────────────────────────────────

const headerTransition = (delay: number): Transition => ({
  duration: 0.65,
  ease: 'easeOut',
  delay,
})

// ─── Sub-component: OpinionesCard ─────────────────────────────────────────────

const OpinionesCard = ({
  user,
  role,
  stars,
  message,
  avatarInitials,
  accentColor = '#F85501',
}: OpinionesCardProps) => (
  <motion.article
    className="relative flex flex-col gap-5 bg-[#131315]/90 border border-neutral-800/40 rounded-[28px] p-7 select-none overflow-hidden h-full"
    whileHover={{
      scale: 1.02,
      borderColor: 'rgba(115,115,115,0.55)',
      boxShadow: `0 25px 50px -12px rgba(0,0,0,0.8), 0 0 32px -6px ${accentColor}44`,
    }}
    transition={{ duration: 0.22, ease: 'easeOut' }}
  >
    {/* Glow blob */}
    <div
      className="absolute -top-10 -left-10 w-36 h-36 rounded-full blur-3xl opacity-10 pointer-events-none"
      style={{ backgroundColor: accentColor }}
    />

    {/* Quote icon */}
    <svg
      className="w-7 h-7 opacity-25"
      style={{ color: accentColor }}
      fill="currentColor"
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      <path d="M10 8C5.6 8 2 11.6 2 16v8h8v-8H6c0-2.2 1.8-4 4-4V8zm16 0c-4.4 0-8 3.6-8 16v8h8v-8h-4c0-2.2 1.8-4 4-4V8z" />
    </svg>

    {/* Message */}
    <p className="text-neutral-300 font-light text-[0.95rem] leading-relaxed flex-1">
      {message}
    </p>

    {/* Stars */}
    <div className="flex gap-1" aria-label={`${stars} de 5 estrellas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4"
          style={{ color: i < stars ? accentColor : '#3f3f46' }}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.062 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.287-3.957z" />
        </svg>
      ))}
    </div>

    {/* Divider */}
    <hr className="border-neutral-800/60" />

    {/* Author */}
    <div className="flex items-center gap-3">
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${accentColor}cc, ${accentColor}55)` }}
        aria-hidden="true"
      >
        {avatarInitials}
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-white font-semibold text-[0.9rem]">{user}</span>
        <span className="text-neutral-500 text-[0.78rem]">{role}</span>
      </div>
    </div>
  </motion.article>
)

// ─── Arrow button ─────────────────────────────────────────────────────────────

const ArrowBtn = ({
  direction,
  onClick,
}: {
  direction: 'prev' | 'next'
  onClick: () => void
}) => (
  <motion.button
    onClick={onClick}
    aria-label={direction === 'prev' ? 'Opinión anterior' : 'Siguiente opinión'}
    className="w-11 h-11 rounded-full border border-neutral-700 flex items-center justify-center cursor-pointer text-white"
    whileHover={{ borderColor: '#F85501', color: '#F85501', scale: 1.08 }}
    whileTap={{ scale: 0.94 }}
    transition={{ duration: 0.18 }}
  >
    {direction === 'prev' ? (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
      </svg>
    ) : (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    )}
  </motion.button>
)

// ─── Main section ─────────────────────────────────────────────────────────────

const Opiniones = () => {
  const n = reviews.length

  /**
   * Infinite loop trick: triple the array.
   * Indices:  0..n-1  →  first clone  (scroll-back buffer)
   *           n..2n-1 →  real items   (visible zone)
   *          2n..3n-1 →  second clone (scroll-forward buffer)
   *
   * We always start at index `n` and teleport silently when we
   * cross into the clone zones after each animation finishes.
   */
  const allCards = [...reviews, ...reviews, ...reviews]

  // Motion value drives the track's translateX directly
  const x = useMotionValue(getX(n))

  // Current position in the extended array (tracked via ref to avoid stale closures)
  const idxRef = useRef(n)

  // Dot indicator (0..n-1)
  const [dotIdx, setDotIdx] = useState(0)

  // Prevent overlapping spring animations
  const busyRef = useRef(false)

  const goTo = useCallback(
    async (newIdx: number) => {
      if (busyRef.current) return
      busyRef.current = true

      idxRef.current = newIdx
      setDotIdx(((newIdx % n) + n) % n)

      // Animate the track to the new position
      await animate(x, getX(newIdx), {
        type: 'spring',
        stiffness: 300,
        damping: 32,
      })

      // Silent teleport: if we entered a clone zone, jump back to the real zone
      // The user sees the same card — no visual glitch.
      if (newIdx >= n * 2) {
        const reset = newIdx - n
        x.set(getX(reset))
        idxRef.current = reset
      } else if (newIdx < n) {
        const reset = newIdx + n
        x.set(getX(reset))
        idxRef.current = reset
      }

      busyRef.current = false
    },
    [n, x],
  )

  const next = useCallback(() => goTo(idxRef.current + 1), [goTo])
  const prev = useCallback(() => goTo(idxRef.current - 1), [goTo])

  // Auto-advance every 5 s
  useEffect(() => {
    const id = setInterval(next, 5000)
    return () => clearInterval(id)
  }, [next])

  return (
    <section className="flex flex-col justify-center text-white h-screen [scroll-snap-align:start] relative overflow-hidden">

      {/* Header — constrained to page margins */}
      <div className="px-6 md:px-20 lg:px-50 mb-10 space-y-3">
        <motion.h2
          className="text-5xl lg:text-6xl font-bold leading-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={headerTransition(0)}
        >
          Nuestros usuarios
        </motion.h2>
        <motion.p
          className="text-neutral-400 font-light text-lg max-w-xl leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={headerTransition(0.15)}
        >
          Opiniones reales de quienes ya transformaron su estilo de vida con Nebula Fitness.
        </motion.p>
      </div>

      {/* ── Carousel — full-bleed, overflows both sides of the screen ── */}
      {/* overflow-x-hidden clips horizontal (for the loop) but lets vertical */}
      {/* shadows/scale bleed through. py-6 -my-6 reserves space for the glow. */}
      <div className="w-full overflow-x-hidden py-6 -my-6">
        <motion.div
          className="flex cursor-grab active:cursor-grabbing"
          style={{ x, gap: CARD_GAP }}
          // Swipe support: detect end of drag gesture
          onPanEnd={(_, info) => {
            if (info.offset.x < -50) next()
            else if (info.offset.x > 50) prev()
          }}
        >
          {allCards.map((review, i) => (
            <div key={i} style={{ width: CARD_W, flexShrink: 0 }}>
              <OpinionesCard {...review} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Navigation — arrows + animated pill dots ── */}
      <div className="px-6 md:px-20 lg:px-50 mt-8 flex items-center gap-4">
        <ArrowBtn direction="prev" onClick={prev} />

        <div className="flex items-center gap-2" role="tablist" aria-label="Opiniones">
          {reviews.map((_, i) => (
            <motion.button
              key={i}
              role="tab"
              aria-selected={i === dotIdx}
              aria-label={`Opinión ${i + 1}`}
              // Jump to the real-zone equivalent for this dot
              onClick={() => goTo(n + i - (idxRef.current % n - dotIdx))}
              animate={{
                width: i === dotIdx ? 24 : 8,
                backgroundColor: i === dotIdx ? '#F85501' : '#3f3f46',
              }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              style={{ height: 8, borderRadius: 999, border: 'none', cursor: 'pointer' }}
            />
          ))}
        </div>

        <ArrowBtn direction="next" onClick={next} />
      </div>

    </section>
  )
}

export default Opiniones