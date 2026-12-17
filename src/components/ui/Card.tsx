import type { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
}

export function Card({ children, interactive = false, className = "", ...props }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-ghost bg-surface p-6 ${
        interactive ? "transition-colors duration-150 hover:border-ghost-strong" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
