import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonVariantOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-[var(--primary)] !text-white shadow-[0_8px_24px_rgba(16,185,129,0.24)] hover:bg-[var(--primary-dark)]',
  secondary: 'bg-[var(--mint)] text-[var(--primary-dark)] hover:bg-[var(--mint-soft)]',
  ghost: 'bg-transparent text-[var(--ink)] hover:bg-[var(--mint)]',
  outline: 'border border-[var(--border)] bg-white text-[var(--ink)] hover:border-[var(--primary)] hover:bg-[var(--mint)]',
  danger: 'bg-[var(--red)] text-white shadow-[0_8px_24px_rgba(239,68,68,0.18)] hover:bg-red-600',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-5 text-sm',
  lg: 'h-14 px-6 text-base',
};

export function buttonVariants({ variant = 'primary', size = 'md', className }: ButtonVariantOptions = {}) {
  return cn(
    'focus-ring inline-flex items-center justify-center gap-2 rounded-[16px] font-semibold transition duration-200 cursor-pointer active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonVariantOptions;

export function Button({ className, variant = 'primary', size = 'md', type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonVariants({ variant, size, className })} {...props} />;
}
