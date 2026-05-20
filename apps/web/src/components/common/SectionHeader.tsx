import { Badge } from '../ui/badge';
import { cn } from '../../lib/cn';

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeader({ eyebrow, title, description, align = 'left', className }: SectionHeaderProps) {
  return (
    <header className={cn('space-y-3', align === 'center' && 'mx-auto max-w-2xl text-center', className)}>
      {eyebrow ? <Badge variant="default">{eyebrow}</Badge> : null}
      <h2 className="text-2xl font-bold tracking-normal text-[var(--ink)] sm:text-3xl">{title}</h2>
      {description ? <p className="text-base leading-7 text-slate-600 font-medium">{description}</p> : null}
    </header>
  );
}
