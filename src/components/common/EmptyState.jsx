import { SearchX } from 'lucide-react'
import Button from './Button.jsx'

export default function EmptyState({
  title = 'No results found',
  message = 'Try adjusting your search or filters.',
  actionLabel,
  actionTo,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface px-6 py-14 text-center">
      <SearchX className="mb-3 h-10 w-10 text-sand" aria-hidden="true" />
      <h3 className="text-lg font-bold text-ink">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-muted">{message}</p>
      {actionLabel && (actionTo || onAction) ? (
        <div className="mt-5">
          <Button variant="outline" to={actionTo} onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </div>
  )
}
