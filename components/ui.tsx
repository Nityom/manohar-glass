import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

export function Brand({ footer = false }: { footer?: boolean }) {
  return <a href="#home" className={`brand ${footer ? 'brand-footer' : ''}`} aria-label="Mohan Glass Decor, home">
    <Image
      src="/images/logo.png"
      alt=""
      width={290}
      height={240}
      sizes={footer ? '54px' : '44px'}
      className="brand-logo"
      loading={footer ? 'lazy' : 'eager'}
      aria-hidden="true"
    />
    <span className="brand-text">
      <span className="brand-word">Mohan</span>
      <span className="brand-descriptor">Glass Decor</span>
    </span>
  </a>;
}

export function LinkButton({ children, href, variant = 'solid', direction = 'up', external = false }: {
  children: ReactNode; href: string; variant?: 'solid' | 'outline' | 'text'; direction?: 'up' | 'down'; external?: boolean;
}) {
  const Icon = direction === 'down' ? ArrowDown : ArrowUpRight;
  return <a className={`action action-${variant}`} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
    {children}<Icon size={17} strokeWidth={1.55} aria-hidden="true" />
  </a>;
}
