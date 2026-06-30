export interface ProcessStep {
  id: string
  title: string
  subtitle: string
}

interface ProcessStepperProps {
  steps: ProcessStep[]
  currentStep: number
}

export function ProcessStepper({ steps, currentStep }: ProcessStepperProps) {

  return (
    <aside
      className="hidden w-72 shrink-0 flex-col justify-center bg-app-forest p-8 md:flex lg:w-80"
      aria-label="Process steps"
    >
      <ol className="flex flex-col gap-8">
        {steps.map((step, index) => {
          const isActive = index === currentStep
          const isCompleted = index < currentStep

          return (
            <li key={step.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'border-white bg-white text-app-forest'
                      : isCompleted
                        ? 'border-white/80 bg-white/20 text-white'
                        : 'border-app-step-inactive text-app-step-inactive'
                  }`}
                  aria-current={isActive ? 'step' : undefined}
                >
                  {index + 1}
                </span>
                {index < steps.length - 1 ? (
                  <span
                    className={`mt-2 h-10 w-px ${isCompleted ? 'bg-white/60' : 'bg-white/20'}`}
                    aria-hidden
                  />
                ) : null}
              </div>
              <div className="pt-1">
                <p
                  className={`text-base font-semibold leading-tight ${
                    isActive ? 'text-white' : isCompleted ? 'text-white/90' : 'text-app-step-inactive'
                  }`}
                >
                  {step.title}
                </p>
                <p className="mt-1 text-xs leading-snug text-app-step-subtitle">{step.subtitle}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </aside>
  )
}
