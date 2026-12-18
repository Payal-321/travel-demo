export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  align = 'left',
  id,
}) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left'

  return (
    <div className={`mb-8 flex flex-col gap-4 md:mb-10 ${align === 'center' ? 'md:items-center' : ''}`}>
      <div className={`flex w-full flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${alignment}`}>
        <div className="max-w-2xl">
          {eyebrow ? (
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-teal">{eyebrow}</p>
          ) : null}
          <h2 id={id} className="text-2xl font-bold text-ink sm:text-3xl">
            {title}
          </h2>
          {subtitle ? <p className="mt-2 text-sm text-muted sm:text-base">{subtitle}</p> : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </div>
  )
}
