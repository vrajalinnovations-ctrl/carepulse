import { cloneElement, isValidElement } from 'react';
import { cx } from '../../lib/ui-helpers';

/**
 * Organic Modern frosted badge component supporting solid gradient, soft frosted,
 * outline frosted, glass, standalone indicator dot, and icon-only variants.
 */
const palette = {
  primary: {
    solid:
      'bg-linear-to-b from-primary-400 via-primary to-primary-600 text-white border border-primary-400/60 ring-1 ring-inset ring-white/30 shadow-sm shadow-primary/30',
    outline:
      'backdrop-blur-md bg-white/30 dark:bg-white/5 border border-primary/45 text-primary-700 dark:text-primary-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    soft:
      'backdrop-blur-md bg-primary/15 border border-primary/30 text-primary-700 dark:text-primary-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    glass:
      'backdrop-blur-xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-primary-700 dark:text-primary-300 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-sm shadow-primary/15',
    dot: 'bg-primary ring-2 ring-white/85 dark:ring-stone-950/90 shadow-xs shadow-primary/50',
  },
  secondary: {
    solid:
      'bg-linear-to-b from-stone-600 via-stone-700 to-stone-900 dark:from-white dark:via-stone-100 dark:to-stone-300 text-white dark:text-stone-950 border border-stone-600/50 dark:border-white ring-1 ring-inset ring-white/25 dark:ring-white/80 shadow-sm shadow-stone-900/20',
    outline:
      'backdrop-blur-md bg-white/30 dark:bg-white/5 border border-stone-400/50 dark:border-white/20 text-stone-700 dark:text-stone-200 ring-1 ring-inset ring-white/50 dark:ring-white/10',
    soft:
      'backdrop-blur-md bg-stone-500/12 dark:bg-white/10 border border-stone-400/30 dark:border-white/15 text-stone-700 dark:text-stone-200 ring-1 ring-inset ring-white/50 dark:ring-white/10',
    glass:
      'backdrop-blur-xl bg-white/60 dark:bg-white/10 border border-white/80 dark:border-white/20 text-stone-800 dark:text-stone-100 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-sm shadow-stone-900/10',
    dot: 'bg-stone-500 dark:bg-stone-300 ring-2 ring-white/85 dark:ring-stone-950/90',
  },
  success: {
    solid:
      'bg-linear-to-b from-emerald-400 via-emerald-500 to-emerald-600 text-white border border-emerald-400/60 ring-1 ring-inset ring-white/30 shadow-sm shadow-emerald-500/30',
    outline:
      'backdrop-blur-md bg-white/30 dark:bg-white/5 border border-emerald-500/45 text-emerald-700 dark:text-emerald-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    soft:
      'backdrop-blur-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    glass:
      'backdrop-blur-xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-emerald-700 dark:text-emerald-300 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-sm shadow-emerald-500/15',
    dot: 'bg-emerald-500 ring-2 ring-white/85 dark:ring-stone-950/90 shadow-xs shadow-emerald-500/50',
  },
  danger: {
    solid:
      'bg-linear-to-b from-rose-400 via-rose-500 to-rose-600 text-white border border-rose-400/60 ring-1 ring-inset ring-white/30 shadow-sm shadow-rose-500/30',
    outline:
      'backdrop-blur-md bg-white/30 dark:bg-white/5 border border-rose-500/45 text-rose-700 dark:text-rose-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    soft:
      'backdrop-blur-md bg-rose-500/15 border border-rose-500/30 text-rose-700 dark:text-rose-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    glass:
      'backdrop-blur-xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-rose-700 dark:text-rose-300 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-sm shadow-rose-500/15',
    dot: 'bg-rose-500 ring-2 ring-white/85 dark:ring-stone-950/90 shadow-xs shadow-rose-500/50',
  },
  warning: {
    solid:
      'bg-linear-to-b from-amber-300 via-amber-400 to-amber-500 text-stone-950 border border-amber-300/70 ring-1 ring-inset ring-white/50 shadow-sm shadow-amber-500/30',
    outline:
      'backdrop-blur-md bg-white/30 dark:bg-white/5 border border-amber-500/45 text-amber-700 dark:text-amber-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    soft:
      'backdrop-blur-md bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    glass:
      'backdrop-blur-xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-amber-700 dark:text-amber-300 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-sm shadow-amber-500/15',
    dot: 'bg-amber-400 ring-2 ring-white/85 dark:ring-stone-950/90 shadow-xs shadow-amber-500/50',
  },
  info: {
    solid:
      'bg-linear-to-b from-cyan-400 via-cyan-500 to-cyan-600 text-white border border-cyan-400/60 ring-1 ring-inset ring-white/30 shadow-sm shadow-cyan-500/30',
    outline:
      'backdrop-blur-md bg-white/30 dark:bg-white/5 border border-cyan-500/45 text-cyan-700 dark:text-cyan-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    soft:
      'backdrop-blur-md bg-cyan-500/15 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    glass:
      'backdrop-blur-xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-cyan-700 dark:text-cyan-300 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-sm shadow-cyan-500/15',
    dot: 'bg-cyan-500 ring-2 ring-white/85 dark:ring-stone-950/90 shadow-xs shadow-cyan-500/50',
  },
  purple: {
    solid:
      'bg-linear-to-b from-purple-400 via-purple-500 to-purple-600 text-white border border-purple-400/60 ring-1 ring-inset ring-white/30 shadow-sm shadow-purple-500/30',
    outline:
      'backdrop-blur-md bg-white/30 dark:bg-white/5 border border-purple-500/45 text-purple-700 dark:text-purple-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    soft:
      'backdrop-blur-md bg-purple-500/15 border border-purple-500/30 text-purple-700 dark:text-purple-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    glass:
      'backdrop-blur-xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-purple-700 dark:text-purple-300 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-sm shadow-purple-500/15',
    dot: 'bg-purple-500 ring-2 ring-white/85 dark:ring-stone-950/90 shadow-xs shadow-purple-500/50',
  },
  pink: {
    solid:
      'bg-linear-to-b from-pink-400 via-pink-500 to-pink-600 text-white border border-pink-400/60 ring-1 ring-inset ring-white/30 shadow-sm shadow-pink-500/30',
    outline:
      'backdrop-blur-md bg-white/30 dark:bg-white/5 border border-pink-500/45 text-pink-700 dark:text-pink-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    soft:
      'backdrop-blur-md bg-pink-500/15 border border-pink-500/30 text-pink-700 dark:text-pink-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    glass:
      'backdrop-blur-xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-pink-700 dark:text-pink-300 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-sm shadow-pink-500/15',
    dot: 'bg-pink-500 ring-2 ring-white/85 dark:ring-stone-950/90 shadow-xs shadow-pink-500/50',
  },
  teal: {
    solid:
      'bg-linear-to-b from-teal-400 via-teal-500 to-teal-600 text-white border border-teal-400/60 ring-1 ring-inset ring-white/30 shadow-sm shadow-teal-500/30',
    outline:
      'backdrop-blur-md bg-white/30 dark:bg-white/5 border border-teal-500/45 text-teal-700 dark:text-teal-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    soft:
      'backdrop-blur-md bg-teal-500/15 border border-teal-500/30 text-teal-700 dark:text-teal-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    glass:
      'backdrop-blur-xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-teal-700 dark:text-teal-300 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-sm shadow-teal-500/15',
    dot: 'bg-teal-500 ring-2 ring-white/85 dark:ring-stone-950/90 shadow-xs shadow-teal-500/50',
  },
  indigo: {
    solid:
      'bg-linear-to-b from-indigo-400 via-indigo-500 to-indigo-600 text-white border border-indigo-400/60 ring-1 ring-inset ring-white/30 shadow-sm shadow-indigo-500/30',
    outline:
      'backdrop-blur-md bg-white/30 dark:bg-white/5 border border-indigo-500/45 text-indigo-700 dark:text-indigo-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    soft:
      'backdrop-blur-md bg-indigo-500/15 border border-indigo-500/30 text-indigo-700 dark:text-indigo-300 ring-1 ring-inset ring-white/40 dark:ring-white/10',
    glass:
      'backdrop-blur-xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-indigo-700 dark:text-indigo-300 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-sm shadow-indigo-500/15',
    dot: 'bg-indigo-500 ring-2 ring-white/85 dark:ring-stone-950/90 shadow-xs shadow-indigo-500/50',
  },
};

const colorAliases = {
  neutral: 'secondary',
  emerald: 'success',
  rose: 'danger',
};

const sizeMap = {
  sm: 'text-xs px-2 py-0.5 leading-4 gap-1',
  md: 'text-xs px-2.5 py-0.5 leading-5 gap-1.5',
  lg: 'text-sm px-3 py-1 leading-5 gap-1.5',
};

const iconSizeMap = {
  sm: 'w-3 h-3',
  md: 'w-3.5 h-3.5',
  lg: 'w-4 h-4',
};

const onlyIconSizeMap = {
  sm: 'w-5 h-5',
  md: 'w-6 h-6',
  lg: 'w-7 h-7',
};

const dotSizeMap = {
  sm: 'h-2 w-2',
  md: 'h-2.5 w-2.5',
  lg: 'h-3 w-3',
};

const radiusMap = {
  default: 'rounded-lg',
  pill: 'rounded-full',
};

function renderBadgeIcon(icon, iconSz) {
  if (!isValidElement(icon)) return icon;
  return cloneElement(icon, {
    className: cx(iconSz, 'shrink-0', icon.props.className),
  });
}

const Badges = ({
  children,
  variant = 'solid',
  color = 'secondary',
  rounded = 'default',
  size = 'md',
  dot = false,
  leftIcon,
  rightIcon,
  onlyIcon = false,
  className = '',
  ...props
}) => {
  const resolvedColor = colorAliases[color] || color;
  const pal = palette[resolvedColor] || palette.secondary;
  const base = dot ? pal.dot : pal[variant] || pal.solid;
  const sz = sizeMap[size] || sizeMap.md;
  const iconSz = iconSizeMap[size] || iconSizeMap.md;
  const onlyIconSz = onlyIconSizeMap[size] || onlyIconSizeMap.md;
  const dotSz = dotSizeMap[size] || dotSizeMap.md;
  const rd = radiusMap[rounded] || radiusMap.default;

  if (dot) {
    return (
      <span
        className={cx('inline-block shrink-0', dotSz, pal.dot, rd, className)}
        {...props}
      />
    );
  }

  if (onlyIcon && (leftIcon || rightIcon)) {
    const icon = leftIcon || rightIcon;
    return (
      <span
        className={cx(
          'inline-flex items-center justify-center shrink-0 transition duration-200',
          onlyIconSz,
          rd,
          base,
          className
        )}
        {...props}
      >
        {renderBadgeIcon(icon, iconSz)}
      </span>
    );
  }

  return (
    <span
      className={cx(
        'inline-flex items-center justify-center font-medium tracking-tight whitespace-nowrap transition duration-200',
        sz,
        rd,
        base,
        className
      )}
      {...props}
    >
      {leftIcon && renderBadgeIcon(leftIcon, iconSz)}
      {children}
      {rightIcon && renderBadgeIcon(rightIcon, iconSz)}
    </span>
  );
};

Badges.Positioned = ({ children, content, position = 'top-right', className = '', ...badgeProps }) => {
  const posMap = {
    'top-right': 'top-0 ltr:right-0 rtl:left-0 ltr:translate-x-1/3 rtl:-translate-x-1/3 -translate-y-1/3',
    'top-left': 'top-0 ltr:left-0 rtl:right-0 ltr:-translate-x-1/3 rtl:translate-x-1/3 -translate-y-1/3',
    'bottom-right': 'bottom-0 ltr:right-0 rtl:left-0 ltr:translate-x-1/3 rtl:-translate-x-1/3 translate-y-1/3',
    'bottom-left': 'bottom-0 ltr:left-0 rtl:right-0 ltr:-translate-x-1/3 rtl:translate-x-1/3 translate-y-1/3',
  };
  const pos = posMap[position] || posMap['top-right'];

  return (
    <div className={cx('relative inline-flex', className)}>
      {children}
      <span className={cx('absolute z-10 pointer-events-none', pos)}>
        {typeof content === 'string' || typeof content === 'number' ? (
          <Badges {...badgeProps}>{content}</Badges>
        ) : (
          content
        )}
      </span>
    </div>
  );
};

export default Badges;
