export const inputClasses =
  'w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary disabled:cursor-not-allowed disabled:bg-background'

export default function FormField({
  label,
  id,
  as = 'input',
  error,
  hint,
  required = false,
  className = '',
  labelClassName = '',
  ...props
}) {
  const describedBy = [error ? `${id}-error` : '', hint ? `${id}-hint` : '']
    .filter(Boolean)
    .join(' ')

  const controlProps = {
    id,
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy || undefined,
    className: `${inputClasses} ${error ? 'border-red-600' : ''} ${className}`,
    ...props,
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={`text-sm font-semibold text-ink ${labelClassName}`}>
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-0.5 text-primary">
            *
          </span>
        ) : null}
      </label>

      {as === 'textarea' ? (
        <textarea rows={props.rows ?? 4} {...controlProps} />
      ) : (
        <input {...controlProps} />
      )}

      {hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={`${id}-error`} role="alert" className="flex items-start gap-1 text-xs font-medium text-red-700">
          <span aria-hidden="true">⚠</span>
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  )
}
