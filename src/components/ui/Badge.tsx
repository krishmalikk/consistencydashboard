import { type HTMLAttributes, forwardRef } from 'react';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple';
  size?: 'sm' | 'md';
  color?: string;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className = '', variant = 'default', size = 'sm', color, children, style, ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center font-medium rounded-full';

    const variants = {
      default: 'bg-bg-hover text-text-secondary',
      success: 'bg-green-500/10 text-green-400',
      warning: 'bg-amber-500/10 text-amber-400',
      danger: 'bg-red-500/10 text-red-400',
      info: 'bg-blue-500/10 text-blue-400',
      purple: 'bg-purple-500/10 text-purple-400',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-2.5 py-1 text-sm',
    };

    const customStyle = color
      ? {
          backgroundColor: `${color}20`,
          color: color,
          ...style,
        }
      : style;

    return (
      <span
        ref={ref}
        className={`${baseStyles} ${!color ? variants[variant] : ''} ${sizes[size]} ${className}`}
        style={customStyle}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
