import { ReactNode } from 'react';
import clsx from 'clsx';

type Props = {
  id?: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
};

export const SectionWrapper = ({ id, children, className, innerClassName }: Props) => (
  <section id={id} className={clsx('relative py-20 md:py-28 px-6 overflow-hidden', className)}>
    <div className={clsx('relative z-10 max-w-6xl mx-auto', innerClassName)}>{children}</div>
  </section>
);
