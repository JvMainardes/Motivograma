import type { ReactNode } from 'react';
import clsx from 'clsx';

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={clsx('py-16 sm:py-20', className)}>
      {children}
    </section>
  );
}
