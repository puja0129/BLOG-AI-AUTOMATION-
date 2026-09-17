import React from 'react';
import Link from 'next/link';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize    = 'sm' | 'md' | 'lg' | 'icon';

interface ButtonProps {
  variant?:  ButtonVariant;
  size?:     ButtonSize;
  loading?:  boolean;
  disabled?: boolean;
  href?:     string;
  onClick?:  (e: React.MouseEvent) => void;
  children:  React.ReactNode;
  className?: string;
  type?:     'button' | 'submit' | 'reset';
  id?:       string;
  title?:    string;
  style?:    React.CSSProperties;
}

export function Button({
  variant  = 'primary',
  size     = 'md',
  loading  = false,
  disabled = false,
  href,
  onClick,
  children,
  className = '',
  type      = 'button',
  id,
  title,
  style,
}: ButtonProps) {
  const sizeClass =
    size === 'sm' ? 'btn-sm' :
    size === 'lg' ? 'btn-lg' :
    size === 'icon' ? 'btn-icon' : '';

  const cls = [
    'btn',
    `btn-${variant}`,
    sizeClass,
    loading ? 'btn-loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (href) {
    return (
      <Link href={href} className={cls} id={id} title={title} style={style}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={cls}
      disabled={disabled || loading}
      onClick={onClick}
      id={id}
      title={title}
      style={style}
    >
      {children}
    </button>
  );
}
