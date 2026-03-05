import type { ReactNode } from "react";

interface SectionProps {
  title: string;
  children: ReactNode;
  isDark: boolean;
  action?: ReactNode;
}

export function Section({ title, children, isDark, action }: SectionProps) {
  return (
    <section>
      <div className="flex items-center justify-between mb-4 px-1">
        <h2
          className={`text-xs font-bold uppercase tracking-wider ${isDark ? "text-stone-500" : "text-stone-400"}`}
        >
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}
