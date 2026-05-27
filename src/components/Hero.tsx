import { motion, type Variants, type Transition } from 'framer-motion'
import personRunning from '../assets/personRunning.png'

// ─── Animation variants ───────────────────────────────────────────────────────

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.9, ease: 'easeOut' } },
}

const slideUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } },
}

const slideLeft: Variants = {
  hidden: { opacity: 0, x: 140, scale: 0.97 },
  show:   { opacity: 1, x: 0,   scale: 1, transition: { duration: 1.3, ease: [0.16, 1, 0.3, 1] } },
}

const bounceTransition: Transition = {
  duration: 1.6,
  ease: 'easeInOut',
  repeat: Infinity,
  repeatType: 'mirror',
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

const Hero = () => {
  return (
    <section className="relative flex items-center h-screen [scroll-snap-align:start] overflow-hidden text-white mx-6 md:mx-20 lg:mx-50">

      {/* ── Radial glow behind the image ── */}
      <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(248,85,1,0.18) 0%, transparent 70%)' }}
      />

      {/* ── Left: Text content ── */}
      <div className="relative z-10 flex flex-col gap-5 pt-24 max-w-3xl">

        {/* Badge */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="show"
          className="inline-flex items-center gap-2 self-start"
        >
          <span className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full border border-neutral-700 bg-white/5 backdrop-blur-sm text-neutral-300">
            <span className="text-base">🔥</span> The Future of Fitness
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="text-5xl lg:text-[3.75rem] font-black leading-[1.08] tracking-tight"
          variants={slideUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
        >
          TRANSFORMA TU CUERPO.<br />
          <span
            style={{
              background: 'linear-gradient(90deg, #F85501 0%, #FF8C42 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            SUPERA TU GRAVEDAD.
          </span>
        </motion.h1>

        {/* Sub-text */}
        <motion.p
          className="text-neutral-400 font-light text-base leading-relaxed max-w-md"
          variants={fadeIn}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.3 }}
        >
          Entrena con un sistema diseñado para llevarte más allá de tus límites.
          Fuerza, disciplina y evolución en un solo lugar.
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex items-center gap-5 mt-4"
          variants={slideUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.48 }}
        >
          {/* Ghost CTA */}
          <motion.button
            className="relative text-sm font-semibold tracking-widest uppercase text-white cursor-pointer group flex items-center gap-2"
            whileHover="hover"
            initial="rest"
          >
            <span>Supera tus límites</span>
            {/* Animated underline */}
            <motion.span
              className="absolute -bottom-0.5 left-0 h-px bg-primary"
              variants={{ rest: { width: 0 }, hover: { width: '100%' } }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
            {/* Arrow icon */}
            <motion.svg
              className="w-4 h-4 text-primary"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              viewBox="0 0 24 24"
              variants={{ rest: { x: 0 }, hover: { x: 5 } }}
              transition={{ duration: 0.25 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
            </motion.svg>
          </motion.button>

          {/* Filled CTA */}
          <motion.button
            className="relative overflow-hidden px-8 py-2.5 rounded-full text-sm font-semibold tracking-widest uppercase text-white cursor-pointer border border-primary"
            style={{ background: 'linear-gradient(135deg, #F85501, #c43e00)' }}
            whileHover={{ scale: 1.04, boxShadow: '0 0 28px rgba(248,85,1,0.5)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            {/* Shine sweep on hover */}
            <motion.span
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.18) 50%, transparent 65%)',
                backgroundSize: '200% 100%',
              }}
              initial={{ backgroundPosition: '200% center' }}
              whileHover={{ backgroundPosition: '-200% center' }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            />
            <span className="relative z-10">Ver programas</span>
          </motion.button>
        </motion.div>

        {/* Social proof strip */}
        <motion.div
          className="flex items-center gap-3 mt-2"
          variants={fadeIn}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.9, delay: 0.65 }}
        >
          {/* Stacked avatar bubbles */}
          <div className="flex -space-x-2.5">
            {['#F85501','#7C3AED','#0EA5E9','#10B981'].map((color, i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-full border-2 border-[#0A0A0A] flex items-center justify-center text-[10px] font-bold text-white"
                style={{ background: `linear-gradient(135deg, ${color}cc, ${color}66)`, zIndex: 4 - i }}
              />
            ))}
          </div>
          <p className="text-neutral-500 text-xs">
            <span className="text-white font-semibold">+2,400</span> atletas ya entrenan con Nebula
          </p>
        </motion.div>
      </div>

      {/* ── Right: Person image ── */}
      <motion.img
        className="absolute right-0 bottom-0 w-[580px] lg:w-[780px] h-auto object-contain pointer-events-none select-none"
        src={personRunning}
        alt="Atleta Nebula Fitness"
        variants={slideLeft}
        initial="hidden"
        animate="show"
        transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
      />

      {/* ── Scroll indicator ── */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5"
        variants={fadeIn}
        initial="hidden"
        animate="show"
        transition={{ duration: 0.9, delay: 0.8 }}
      >
        <span className="text-[10px] tracking-widest uppercase text-neutral-600">Scroll</span>
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
          className="w-5 h-5 text-primary cursor-pointer hover:text-white transition-colors duration-300"
          animate={{ y: [0, 7, 0] }}
          transition={bounceTransition}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </motion.svg>
      </motion.div>

    </section>
  )
}

export default Hero