import { Link } from 'react-router-dom';
import { cn } from '../../utils';

interface LogoProps {
  variant?: 'default' | 'white' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Logo({ variant = 'default', size = 'md', className, ...props }: LogoProps) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  };

  const textSizeClasses = {
    sm: 'text-heading-sm',
    md: 'text-heading-md',
    lg: 'text-heading-lg',
  };

  const colorClasses = {
    default: 'text-brand-navy',
    white: 'text-white',
    dark: 'text-brand-navy-900',
  };

  const iconColorClasses = {
    default: 'text-brand-orange',
    white: 'text-brand-orange',
    dark: 'text-brand-orange',
  };

  const bgClasses = {
    default: 'bg-brand-orange/10',
    white: 'bg-white/20',
    dark: 'bg-brand-orange/20',
  };

  return (
    <Link to="/" className={cn('flex items-center gap-2.5', className)} aria-label="Milehah Engineering Home" {...props}>
      <span className={cn(
        'inline-flex items-center justify-center rounded-xl',
        sizeClasses[size],
        bgClasses[variant]
      )}>
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={cn(sizeClasses[size], iconColorClasses[variant])} aria-hidden="true">
          <defs>
            <linearGradient id="logoGradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ff6b00" stopOpacity="1"/>
              <stop offset="100%" stopColor="#ff8c00" stopOpacity="1"/>
            </linearGradient>
          </defs>
          {/* Shield/Protection shape */}
          <path d="M20 2L6 6.5V18c0 6.5 5 12 14 14.5 9-2.5 14-8 14-14.5V6.5L20 2z" stroke="url(#logoGradient)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          {/* Lightning bolt inside */}
          <path d="M20 10V14L15 14L18 22L25 14L20 14V10Z" fill="url(#logoGradient)"/>
          {/* Small accent dots */}
          <circle cx="12" cy="12" r="1.5" fill="#ff6b00" opacity="0.8"/>
          <circle cx="28" cy="12" r="1.5" fill="#ff6b00" opacity="0.8"/>
        </svg>
      </span>
      <span className={cn(
        'font-heading font-bold',
        textSizeClasses[size],
        colorClasses[variant],
        'tracking-tight'
      )}>
        Milehah
      </span>
    </Link>
  );
}

export function LogoMark({ variant = 'default', size = 'md', className, ...props }: Omit<LogoProps, 'variant'> & { variant?: 'default' | 'white' | 'dark' }) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  };

  const colorClasses = {
    default: 'text-brand-orange',
    white: 'text-brand-orange',
    dark: 'text-brand-orange',
  };

  const bgClasses = {
    default: 'bg-brand-orange/10',
    white: 'bg-white/20',
    dark: 'bg-brand-orange/20',
  };

  return (
    <span className={cn('inline-flex items-center justify-center rounded-xl', sizeClasses[size], bgClasses[variant], className)} {...props}>
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={cn(sizeClasses[size], colorClasses[variant])} aria-hidden="true">
        <defs>
          <linearGradient id="logoGradientMark" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff6b00" stopOpacity="1"/>
            <stop offset="100%" stopColor="#ff8c00" stopOpacity="1"/>
          </linearGradient>
        </defs>
        <path d="M20 2L6 6.5V18c0 6.5 5 12 14 14.5 9-2.5 14-8 14-14.5V6.5L20 2z" stroke="url(#logoGradientMark)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 10V14L15 14L18 22L25 14L20 14V10Z" fill="url(#logoGradientMark)"/>
        <circle cx="12" cy="12" r="1.5" fill="#ff6b00" opacity="0.8"/>
        <circle cx="28" cy="12" r="1.5" fill="#ff6b00" opacity="0.8"/>
      </svg>
    </span>
  );
}