import { Check } from 'lucide-react'

export default function BookingStepper({ steps, currentStep }) {
  return (
    <nav aria-label="Booking progress" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 sm:gap-3">
        {steps.map((step, index) => {
          const number = index + 1
          const state = number === currentStep ? 'current' : number < currentStep ? 'done' : 'todo'
          return (
            <li key={step} className="flex items-center gap-2 sm:gap-3">
              <span
                aria-current={state === 'current' ? 'step' : undefined}
                className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold sm:text-sm ${
                  state === 'current'
                    ? 'bg-primary text-white'
                    : state === 'done'
                      ? 'bg-teal/20 text-ink'
                      : 'bg-surface text-muted border border-border'
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${
                    state === 'current'
                      ? 'bg-white/20 text-white'
                      : state === 'done'
                        ? 'bg-teal text-ink'
                        : 'bg-background text-muted'
                  }`}
                  aria-hidden="true"
                >
                  {state === 'done' ? <Check className="h-3 w-3" /> : number}
                </span>
                {step}
              </span>
              {index < steps.length - 1 ? (
                <span className="hidden h-px w-6 bg-border sm:block" aria-hidden="true" />
              ) : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
