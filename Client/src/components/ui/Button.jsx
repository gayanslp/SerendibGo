import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-ocean-900 text-sand-50 hover:bg-ocean-800 shadow-sm hover:shadow active:bg-ocean-950',
  tropical:
    'bg-tropical-600 text-sand-50 hover:bg-tropical-700 shadow-sm hover:shadow active:bg-tropical-800',
  secondary:
    'bg-sand-100 text-ocean-950 border border-sand-200 hover:bg-sand-200/70 hover:border-sand-300',
  outline:
    'bg-transparent text-ocean-900 border border-ocean-900/20 hover:bg-ocean-50 hover:border-ocean-900/40',
  outlineLight:
    'bg-sand-50/10 text-sand-50 border border-sand-50/35 hover:bg-sand-50/20 backdrop-blur-sm',
  ghost: 'bg-transparent text-ocean-900 hover:bg-sand-100',
};

const SIZE_CLASSES = {
  sm: 'px-3.5 py-2 text-sm gap-1.5 rounded-xl',
  md: 'px-5 py-2.5 text-sm gap-2 rounded-xl',
  lg: 'px-6 py-3.5 text-base gap-2.5 rounded-2xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses = `inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
  } ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClasses} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={baseClasses} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={baseClasses} {...props}>
      {children}
    </button>
  );
}
