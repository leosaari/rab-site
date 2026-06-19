'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'ghost' | 'dark';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-tight transition-colors duration-300 ease-soft select-none';

const variants: Record<Variant, string> = {
  primary: 'bg-ration text-sel hover:bg-[#4c5e31] shadow-soft',
  ghost:
    'bg-transparent text-current ring-1 ring-current/25 hover:ring-current/60',
  dark: 'bg-poivre text-sel hover:bg-black',
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

export function Button({
  children,
  variant = 'primary',
  className = '',
  href,
  onClick,
  type = 'button',
}: CommonProps & {
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
}) {
  const content = (
    <motion.span
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block" data-cursor="hover">
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} data-cursor="hover" className="inline-block">
      {content}
    </button>
  );
}
