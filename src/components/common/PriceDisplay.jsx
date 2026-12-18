export default function PriceDisplay({ amount, className = '', suffix, as: Tag = 'span' }) {
  return (
    <Tag className={`font-bold text-ink ${className}`}>
      <span aria-hidden="true">₹</span>
      {new Intl.NumberFormat('en-IN').format(amount)}
      {suffix ? <span className="ml-1 text-sm font-medium text-muted">{suffix}</span> : null}
    </Tag>
  )
}
