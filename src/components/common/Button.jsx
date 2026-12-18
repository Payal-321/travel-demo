import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-primary text-white hover:bg-primary/90',
  secondary: 'bg-teal text-ink hover:bg-teal/90',
  gold: 'bg-gold text-ink hover:bg-gold/90',
  outline: 'border border-primary bg-surface text-primary hover:bg-primary/5',
  ghost: 'text-muted hover:bg-background hover:text-ink',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3 text-base',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  fullWidth = false,
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors',
    variants[variant] ?? variants.primary,
    sizes[size] ?? sizes.md,
    fullWidth ? 'w-full' : '',
    disabled ? 'cursor-not-allowed opacity-60' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (disabled && (to || href)) {
    return (
      <span className={`${classes} aria-disabled`} {...props}>
        {children}
      </span>
    )
  }

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {children}
    </button>
  )
}
