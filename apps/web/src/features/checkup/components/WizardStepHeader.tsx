import { Badge } from '../../../components/ui/badge';

type WizardStepHeaderProps = {
  currentStep: number;
  totalSteps: number;
  title: string;
  description?: string;
};

export function WizardStepHeader({ currentStep, totalSteps, title, description }: WizardStepHeaderProps) {
  return (
    <div className="mb-7 sm:mb-8">
      <Badge
        variant="default"
        className="mb-3 text-[var(--primary-dark)] border-[var(--primary)]/20 bg-[var(--mint)] shadow-none font-bold tracking-wide text-xs"
      >
        Langkah {currentStep} dari {totalSteps}
      </Badge>
      <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] tracking-tight leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-sm text-slate-600 font-medium leading-relaxed mt-2 max-w-lg">
          {description}
        </p>
      )}
    </div>
  );
}
