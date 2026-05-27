import { motion, type Transition, type TargetAndTransition } from 'framer-motion'
import stars from '../assets/stars.png'
import NebulaCards from './NebulaCards'

// ─── Card data ────────────────────────────────────────────────────────────────

const cards = [
  {
    emoji: '🔥',
    title: 'Entrenamiento inteligente',
    description: 'Rutinas diseñadas por expertos para maximizar resultados en menos tiempo.',
    accentColor: '#F85501',
    revealDelay: 0,
    floatIndex: 0,
  },
  {
    emoji: '⚡',
    title: 'Disciplina y constancia',
    description: 'Construye hábitos sólidos que transformen tu físico y tu mentalidad.',
    accentColor: '#F59E0B',
    revealDelay: 0.1,
    floatIndex: 1,
  },
  {
    emoji: '🌌',
    title: 'Evolución continua',
    description: 'Supera tus límites con un sistema creado para que progreses cada semana.',
    accentColor: '#7C3AED',
    revealDelay: 0.2,
    floatIndex: 2,
  },
  {
    emoji: '🚀',
    title: 'Rendimiento real',
    description: 'Mejora tu fuerza, resistencia y condición física de forma medible.',
    accentColor: '#0EA5E9',
    revealDelay: 0.3,
    floatIndex: 3,
  },
]

// ─── Float configs ────────────────────────────────────────────────────────────

const floatConfigs: { animate: TargetAndTransition; transition: Transition }[] = [
  {
    animate: { y: [0, -10, -5, 0], x: [0, 3, -2, 0] },
    transition: { duration: 5.5, ease: 'easeInOut', repeat: Infinity, delay: 0 },
  },
  {
    animate: { y: [0, -7, -13, -6, 0], x: [0, -3, 2, 1, 0] },
    transition: { duration: 7.2, ease: 'easeInOut', repeat: Infinity, delay: 1.1 },
  },
  {
    animate: { y: [0, -12, -4, 0], x: [0, -2, 3, 0] },
    transition: { duration: 6.3, ease: 'easeInOut', repeat: Infinity, delay: 0.5 },
  },
  {
    animate: { y: [0, -6, -11, -3, 0], x: [0, 2, -3, 1, 0] },
    transition: { duration: 8.1, ease: 'easeInOut', repeat: Infinity, delay: 1.8 },
  },
]

const enterTransition = (delay: number): Transition => ({
  duration: 0.75,
  ease: [0.16, 1, 0.3, 1],
  delay,
})

// ─── CardReveal ───────────────────────────────────────────────────────────────

interface CardRevealProps {
  revealDelay: number
  floatIndex: number
  emoji: string
  title: string
  description: string
  accentColor: string
}

const CardReveal = ({
  revealDelay,
  floatIndex,
  emoji,
  title,
  description,
  accentColor,
}: CardRevealProps) => (
  <motion.div
    initial={{ opacity: 0, y: 48, scale: 0.96 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={enterTransition(revealDelay)}
  >
    <motion.div
      animate={floatConfigs[floatIndex].animate}
      transition={{
        ...floatConfigs[floatIndex].transition,
        delay: revealDelay + 0.75,
      }}
    >
      <NebulaCards
        emoji={emoji}
        title={title}
        description={description}
        accentColor={accentColor}
      />
    </motion.div>
  </motion.div>
)

// ─── PorqueNebula ─────────────────────────────────────────────────────────────

const PorqueNebula = () => {
  return (
    <section className="flex flex-col justify-center text-white mx-6 md:mx-20 lg:mx-50 h-screen [scroll-snap-align:start] relative">

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center z-10 w-full">

        {/* ── Left Column: heading ── */}
        <div className="lg:col-span-6 space-y-6">

          {/* Badge */}
          <motion.span
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full border border-neutral-700 bg-white/5 text-neutral-400"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={enterTransition(0)}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
            Por qué elegirnos
          </motion.span>

          {/* Heading */}
          <motion.h2
            className="text-5xl lg:text-6xl font-black leading-[1.06] tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={enterTransition(0.1)}
          >
            ¿Por qué{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #F85501 0%, #FF8C42 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Nebula
            </span>
            {' '}Fitness?
          </motion.h2>

          {/* Separator */}
          <motion.div
            className="h-px w-16 rounded-full bg-primary/60"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            style={{ transformOrigin: 'left' }}
            transition={enterTransition(0.2)}
          />

          {/* Subtitle */}
          <motion.p
            className="font-light text-neutral-400 text-base lg:text-lg leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={enterTransition(0.25)}
          >
            Entrenamiento moderno enfocado en rendimiento, disciplina y evolución constante.
            Una plataforma construida para atletas que buscan resultados reales.
          </motion.p>

          {/* Stats row */}
          <motion.div
            className="flex gap-8 pt-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={enterTransition(0.35)}
          >
            {[
              { value: '+2,400', label: 'Atletas activos' },
              { value: '98%',    label: 'Satisfacción' },
              { value: '4.9★',   label: 'Valoración' },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-0.5">
                <span
                  className="text-2xl font-black"
                  style={{
                    background: 'linear-gradient(90deg, #F85501, #FF8C42)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {value}
                </span>
                <span className="text-neutral-500 text-xs tracking-wide">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right Column: Bento Grid ── */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-5 items-start w-full lg:ml-auto">

          {/* Col A — offset down on lg */}
          <div className="flex flex-col gap-5">
            <CardReveal {...cards[0]} />
            <CardReveal {...cards[2]} />
          </div>

          {/* Col B — offset up via mt */}
          <div className="flex flex-col gap-5 lg:mt-10">
            <CardReveal {...cards[1]} />
            <CardReveal {...cards[3]} />
          </div>

        </div>

      </div>

      {/* Background stars decoration */}
      <img
        className="absolute top-16 left-0 w-[800px] h-auto object-cover z-0 pointer-events-none opacity-60"
        src={stars}
        alt=""
        aria-hidden="true"
      />

    </section>
  )
}

export default PorqueNebula
