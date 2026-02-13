import { cn } from '@/lib/utils';

type CardShellProps = {
  className?: string;
  children: React.ReactNode;
};

export function CardShell({ className, children }: CardShellProps) {
  return (
    <section className={cn('rounded-3xl bg-white/80 p-6 shadow-romantic backdrop-blur md:p-8', className)}>
      {children}
    </section>
  );
}
