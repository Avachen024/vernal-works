import type { ReactNode } from 'react';

type GlassPanelProps = {
  children: ReactNode;
  className?: string;
};

export default function GlassPanel({ children, className = '' }: GlassPanelProps) {
  return <section className={`hub-note ${className}`.trim()}>{children}</section>;
}
