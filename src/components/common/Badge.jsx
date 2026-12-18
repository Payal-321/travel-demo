const variants = {
  gold: 'bg-gold text-ink',
  teal: 'bg-teal text-ink',
  primary: 'bg-primary text-white',
  neutral: 'bg-sand/25 text-ink border border-sand/50',
  outline: 'border border-border bg-surface text-muted',
}

export default function Badge({ children, variant = 'neutral', className = '', icon = null }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
        variants[variant] ?? variants.neutral
      } ${className}`}
    >
      {icon}
      {children}
    </span>
  )
}
