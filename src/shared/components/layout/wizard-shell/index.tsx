import type { ReactNode } from 'react'
import { ProcessStepper, type ProcessStep } from '../process-stepper'

interface WizardShellProps {
  steps: ProcessStep[]
  currentStep: number
  children: ReactNode
  mobileStepLabel?: string
}

export function WizardShell({ steps, currentStep, children, mobileStepLabel }: WizardShellProps) {
  return (
    <div className="w-full h-full flex min-h-0 flex-1">
      <ProcessStepper steps={steps} currentStep={currentStep} />
      <div className="flex min-w-0 flex-1 flex-col">
        {mobileStepLabel ? (
          <p className="border-b border-app-border bg-app-surface px-5 py-3 text-sm font-medium text-app-muted md:hidden">
            {mobileStepLabel}
          </p>
        ) : null}
        <div className="flex flex-1 flex-col px-5 py-6 md:px-10 md:py-8">{children}</div>
      </div>
    </div>
  )
}
