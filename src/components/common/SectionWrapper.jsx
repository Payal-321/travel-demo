import Container from './Container.jsx'

export default function SectionWrapper({
  children,
  className = '',
  tone = 'default',
  id,
  as: Tag = 'section',
  'aria-labelledby': ariaLabelledBy,
}) {
  const tones = {
    default: 'bg-background',
    surface: 'bg-surface',
    soft: 'bg-aqua/10',
    warm: 'bg-gold/10',
    neutral: 'bg-sand/10',
  }

  return (
    <Tag
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`${tones[tone] ?? tones.default} py-12 md:py-16 lg:py-20 ${className}`}
    >
      <Container>{children}</Container>
    </Tag>
  )
}
