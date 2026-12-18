import { Loader2 } from 'lucide-react'

export default function LoadingState({ label = 'Loading…', full = false, className = '' }) {
  const content = (
    <div className={`flex flex-col items-center justify-center gap-3 ${full ? 'min-h-[50vh]' : 'py-10'} ${className}`}>
      <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
      <p className="text-sm text-muted">{label}</p>
    </div>
  )

  if (full) {
    return (
      <div role="status" aria-live="polite" className="min-h-screen bg-background">
        {content}
      </div>
    )
  }

  return (
    <div role="status" aria-live="polite">
      {content}
    </div>
  )
}
