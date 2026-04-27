import { ReactNode } from 'react';
import clsx from 'clsx';

type Props = {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  featured?: boolean;
};

export const GlowCard = ({ children, className, hover = true, featured = false }: Props) => (
  <div
    className={clsx(
      'relative rounded-2xl border bg-bg-elevated/70 backdrop-blur-xl transition-all duration-500',
      featured ? 'border-lime/40 shadow-[0_0_60px_rgba(200,255,0,0.08)]' : 'border-border',
      hover && !featured && 'hover:border-lime/20 hover:bg-lime/[0.02] hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(200,255,0,0.05)]',
      className
    )}
  >
    {children}
  </div>
);
