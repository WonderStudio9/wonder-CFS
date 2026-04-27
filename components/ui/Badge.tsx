import { ReactNode } from 'react';
import clsx from 'clsx';

type Props = {
  children: ReactNode;
  className?: string;
  withDot?: boolean;
};

export const Badge = ({ children, className, withDot }: Props) => (
  <span
    className={clsx(
      'inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.18em]',
      'border border-lime/30 bg-lime/10 text-lime backdrop-blur-sm',
      className
    )}
  >
    {withDot && <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse-dot" />}
    {children}
  </span>
);

export const SectionLabel = ({ children }: { children: ReactNode }) => (
  <div className="flex items-center gap-3 mb-4">
    <span className="text-[10px] font-bold tracking-[0.32em] uppercase text-lime">{children}</span>
    <span className="h-px w-16 bg-gradient-to-r from-lime/30 to-transparent" />
  </div>
);
