import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const Tag = motion[as] ?? motion.div
  return (
    <Tag
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </Tag>
  )
}

export function SectionHeading({ eyebrow, title, dark = false, className = '' }) {
  return (
    <Reveal className={className}>
      <p className={`eyebrow ${dark ? 'text-lilac' : ''}`}>{eyebrow}</p>
      <h2 className="mt-3 heading">{title}</h2>
    </Reveal>
  )
}

export function PictureOrPlaceholder({ src, alt, label, className = '', imgClassName = 'object-cover' }) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" className={`w-full h-full ${imgClassName} ${className}`} />
  }
  return (
    <div className={`flex items-center justify-center w-full h-full text-sm text-subtle ${className}`}>
      {label}
    </div>
  )
}
