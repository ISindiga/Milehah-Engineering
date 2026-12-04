import React, { forwardRef, ButtonHTMLAttributes, ReactElement } from 'react';
import { cn } from '../../utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    children,
    variant = 'primary',
    size = 'md',
    loading = false,
    iconLeft,
    iconRight,
    fullWidth = false,
    asChild = false,
    className,
    disabled,
    ...props
  }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center gap-2 font-heading font-medium rounded-lg transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variantClasses = {
      primary: 'bg-brand-orange text-white hover:bg-brand-orange-600 active:bg-brand-orange-700 focus-visible:ring-brand-orange shadow-lg shadow-brand-orange/30',
      secondary: 'bg-transparent border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white focus-visible:ring-brand-navy',
      outline: 'bg-transparent border-2 border-brand-grey-300 text-brand-charcoal hover:bg-brand-grey-100 focus-visible:ring-brand-grey-400',
      ghost: 'bg-transparent text-brand-charcoal hover:bg-brand-grey-100 focus-visible:ring-brand-grey-400',
    };

    const sizeClasses = {
      sm: 'px-4 py-2 text-body-sm',
      md: 'px-6 py-3 text-body-lg',
      lg: 'px-8 py-4 text-heading-sm',
    };

    const widthClass = fullWidth ? 'w-full' : '';

    const combinedClasses = cn(baseClasses, variantClasses[variant], sizeClasses[size], widthClass, className);

    // Handle asChild pattern - render the single child element with our props
    if (asChild && React.isValidElement(children) && !Array.isArray(children)) {
      const child = children as ReactElement<any>;
      return (
        <child.type
          ref={ref as any}
          className={cn(child.props.className, combinedClasses)}
          disabled={disabled || loading}
          {...child.props}
          {...props}
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              {child.props.children}
            </>
          ) : (
            child.props.children
          )}
        </child.type>
      );
    }

    return (
      <button
        ref={ref}
        className={combinedClasses}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {!loading && iconLeft}
        {children}
        {!loading && iconRight}
      </button>
    );
  }
);

Button.displayName = 'Button';