type LoadingStateProps = {
  title: string;
  description?: string;
};

export function LoadingState({ title, description }: LoadingStateProps) {
  return (
    <div className="rounded-[24px] border border-[var(--border)] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      <div className="mb-4 h-3 w-24 animate-pulse rounded-full bg-[var(--mint-soft)]" />
      <h3 className="font-bold text-[var(--ink)]">{title}</h3>
      {description ? <p className="mt-2 text-sm leading-6 text-slate-600 font-medium">{description}</p> : null}
      <div className="mt-5 space-y-2">
        <div className="h-3 w-full animate-pulse rounded-full bg-slate-100" />
        <div className="h-3 w-2/3 animate-pulse rounded-full bg-slate-100" />
      </div>
    </div>
  );
}
