import React from 'react'
import { motion } from 'framer-motion'

interface NebulaCardProps {
  emoji: React.ReactNode
  title: string
  description: string
  accentColor?: string
}

const NebulaCards: React.FC<NebulaCardProps> = ({
  emoji,
  title,
  description,
  accentColor = '#F85501',
}) => {
  return (
    <motion.article
      className="relative bg-[#131315]/90 border border-neutral-800/40 rounded-[28px] p-8 md:p-9 flex flex-col gap-5 select-none cursor-default overflow-hidden"
      whileHover={{
        scale: 1.03,
        borderColor: `${accentColor}55`,
        boxShadow: `0 25px 50px -12px rgba(0,0,0,0.75), 0 0 28px -8px ${accentColor}33`,
      }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
    >
      {/* Subtle corner glow */}
      <div
        className="absolute -top-8 -left-8 w-28 h-28 rounded-full blur-2xl opacity-15 pointer-events-none"
        style={{ backgroundColor: accentColor }}
      />

      {/* Emoji / icon in a tinted pill */}
      <div
        className="self-start flex items-center justify-center w-12 h-12 rounded-2xl text-2xl"
        style={{ background: `${accentColor}1a`, border: `1px solid ${accentColor}33` }}
      >
        {typeof emoji === 'string' ? (
          <span className="filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">{emoji}</span>
        ) : (
          emoji
        )}
      </div>

      <div className="space-y-2">
        <h3 className="text-[1.1rem] font-bold tracking-wide text-white uppercase leading-snug">
          {title}
        </h3>
        <p className="text-neutral-400 font-light text-[0.9rem] leading-relaxed">
          {description}
        </p>
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-8 right-8 h-px opacity-20 rounded-full"
        style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }}
      />
    </motion.article>
  )
}

export default NebulaCards
