import { Info, CheckCircle2, AlertTriangle, XCircle, X } from 'lucide-react';
import Button from './buttons';
import { cx } from '../../lib/ui-helpers';

const COLOR_MAP = {
  primary: {
    solid:
      'bg-linear-to-b from-primary-400 via-primary to-primary-600 text-white border border-primary-400/60 ring-1 ring-inset ring-white/30 shadow-lg shadow-primary/25',
    outline:
      'backdrop-blur-xl bg-white/35 dark:bg-white/5 border border-primary/45 text-primary-700 dark:text-primary-300 ring-1 ring-inset ring-white/50 dark:ring-white/10',
    soft:
      'backdrop-blur-xl bg-primary/15 border border-primary/30 text-primary-800 dark:text-primary-200 ring-1 ring-inset ring-white/45 dark:ring-white/10',
    glass:
      'backdrop-blur-2xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-primary-800 dark:text-primary-200 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-lg shadow-primary/15',
    iconBox: 'bg-primary/15 border border-primary/25 text-primary-700 dark:text-primary-300',
    solidIconBox: 'bg-white/20 border border-white/30 text-white',
    closeTone: 'text-current',
  },
  success: {
    solid:
      'bg-linear-to-b from-emerald-400 via-emerald-500 to-emerald-600 text-white border border-emerald-400/60 ring-1 ring-inset ring-white/30 shadow-lg shadow-emerald-500/25',
    outline:
      'backdrop-blur-xl bg-white/35 dark:bg-white/5 border border-emerald-500/45 text-emerald-700 dark:text-emerald-300 ring-1 ring-inset ring-white/50 dark:ring-white/10',
    soft:
      'backdrop-blur-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-200 ring-1 ring-inset ring-white/45 dark:ring-white/10',
    glass:
      'backdrop-blur-2xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-emerald-800 dark:text-emerald-200 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-lg shadow-emerald-500/15',
    iconBox: 'bg-emerald-500/15 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300',
    solidIconBox: 'bg-white/20 border border-white/30 text-white',
    closeTone: 'text-current',
  },
  danger: {
    solid:
      'bg-linear-to-b from-rose-400 via-rose-500 to-rose-600 text-white border border-rose-400/60 ring-1 ring-inset ring-white/30 shadow-lg shadow-rose-500/25',
    outline:
      'backdrop-blur-xl bg-white/35 dark:bg-white/5 border border-rose-500/45 text-rose-700 dark:text-rose-300 ring-1 ring-inset ring-white/50 dark:ring-white/10',
    soft:
      'backdrop-blur-xl bg-rose-500/15 border border-rose-500/30 text-rose-800 dark:text-rose-200 ring-1 ring-inset ring-white/45 dark:ring-white/10',
    glass:
      'backdrop-blur-2xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-rose-800 dark:text-rose-200 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-lg shadow-rose-500/15',
    iconBox: 'bg-rose-500/15 border border-rose-500/25 text-rose-700 dark:text-rose-300',
    solidIconBox: 'bg-white/20 border border-white/30 text-white',
    closeTone: 'text-current',
  },
  warning: {
    solid:
      'bg-linear-to-b from-amber-300 via-amber-400 to-amber-500 text-stone-950 border border-amber-300/70 ring-1 ring-inset ring-white/50 shadow-lg shadow-amber-500/25',
    outline:
      'backdrop-blur-xl bg-white/35 dark:bg-white/5 border border-amber-500/45 text-amber-700 dark:text-amber-300 ring-1 ring-inset ring-white/50 dark:ring-white/10',
    soft:
      'backdrop-blur-xl bg-amber-500/15 border border-amber-500/30 text-amber-800 dark:text-amber-200 ring-1 ring-inset ring-white/45 dark:ring-white/10',
    glass:
      'backdrop-blur-2xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-amber-800 dark:text-amber-200 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-lg shadow-amber-500/15',
    iconBox: 'bg-amber-500/15 border border-amber-500/25 text-amber-700 dark:text-amber-300',
    solidIconBox: 'bg-stone-950/10 border border-stone-950/15 text-stone-950',
    closeTone: 'text-current',
  },
  info: {
    solid:
      'bg-linear-to-b from-cyan-400 via-cyan-500 to-cyan-600 text-white border border-cyan-400/60 ring-1 ring-inset ring-white/30 shadow-lg shadow-cyan-500/25',
    outline:
      'backdrop-blur-xl bg-white/35 dark:bg-white/5 border border-cyan-500/45 text-cyan-700 dark:text-cyan-300 ring-1 ring-inset ring-white/50 dark:ring-white/10',
    soft:
      'backdrop-blur-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-800 dark:text-cyan-200 ring-1 ring-inset ring-white/45 dark:ring-white/10',
    glass:
      'backdrop-blur-2xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-cyan-800 dark:text-cyan-200 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-lg shadow-cyan-500/15',
    iconBox: 'bg-cyan-500/15 border border-cyan-500/25 text-cyan-700 dark:text-cyan-300',
    solidIconBox: 'bg-white/20 border border-white/30 text-white',
    closeTone: 'text-current',
  },
  purple: {
    solid:
      'bg-linear-to-b from-purple-400 via-purple-500 to-purple-600 text-white border border-purple-400/60 ring-1 ring-inset ring-white/30 shadow-lg shadow-purple-500/25',
    outline:
      'backdrop-blur-xl bg-white/35 dark:bg-white/5 border border-purple-500/45 text-purple-700 dark:text-purple-300 ring-1 ring-inset ring-white/50 dark:ring-white/10',
    soft:
      'backdrop-blur-xl bg-purple-500/15 border border-purple-500/30 text-purple-800 dark:text-purple-200 ring-1 ring-inset ring-white/45 dark:ring-white/10',
    glass:
      'backdrop-blur-2xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-purple-800 dark:text-purple-200 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-lg shadow-purple-500/15',
    iconBox: 'bg-purple-500/15 border border-purple-500/25 text-purple-700 dark:text-purple-300',
    solidIconBox: 'bg-white/20 border border-white/30 text-white',
    closeTone: 'text-current',
  },
  pink: {
    solid:
      'bg-linear-to-b from-pink-400 via-pink-500 to-pink-600 text-white border border-pink-400/60 ring-1 ring-inset ring-white/30 shadow-lg shadow-pink-500/25',
    outline:
      'backdrop-blur-xl bg-white/35 dark:bg-white/5 border border-pink-500/45 text-pink-700 dark:text-pink-300 ring-1 ring-inset ring-white/50 dark:ring-white/10',
    soft:
      'backdrop-blur-xl bg-pink-500/15 border border-pink-500/30 text-pink-800 dark:text-pink-200 ring-1 ring-inset ring-white/45 dark:ring-white/10',
    glass:
      'backdrop-blur-2xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-pink-800 dark:text-pink-200 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-lg shadow-pink-500/15',
    iconBox: 'bg-pink-500/15 border border-pink-500/25 text-pink-700 dark:text-pink-300',
    solidIconBox: 'bg-white/20 border border-white/30 text-white',
    closeTone: 'text-current',
  },
  teal: {
    solid:
      'bg-linear-to-b from-teal-400 via-teal-500 to-teal-600 text-white border border-teal-400/60 ring-1 ring-inset ring-white/30 shadow-lg shadow-teal-500/25',
    outline:
      'backdrop-blur-xl bg-white/35 dark:bg-white/5 border border-teal-500/45 text-teal-700 dark:text-teal-300 ring-1 ring-inset ring-white/50 dark:ring-white/10',
    soft:
      'backdrop-blur-xl bg-teal-500/15 border border-teal-500/30 text-teal-800 dark:text-teal-200 ring-1 ring-inset ring-white/45 dark:ring-white/10',
    glass:
      'backdrop-blur-2xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-teal-800 dark:text-teal-200 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-lg shadow-teal-500/15',
    iconBox: 'bg-teal-500/15 border border-teal-500/25 text-teal-700 dark:text-teal-300',
    solidIconBox: 'bg-white/20 border border-white/30 text-white',
    closeTone: 'text-current',
  },
  indigo: {
    solid:
      'bg-linear-to-b from-indigo-400 via-indigo-500 to-indigo-600 text-white border border-indigo-400/60 ring-1 ring-inset ring-white/30 shadow-lg shadow-indigo-500/25',
    outline:
      'backdrop-blur-xl bg-white/35 dark:bg-white/5 border border-indigo-500/45 text-indigo-700 dark:text-indigo-300 ring-1 ring-inset ring-white/50 dark:ring-white/10',
    soft:
      'backdrop-blur-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-800 dark:text-indigo-200 ring-1 ring-inset ring-white/45 dark:ring-white/10',
    glass:
      'backdrop-blur-2xl bg-white/55 dark:bg-white/10 border border-white/75 dark:border-white/20 text-indigo-800 dark:text-indigo-200 ring-1 ring-inset ring-white/80 dark:ring-white/15 shadow-lg shadow-indigo-500/15',
    iconBox: 'bg-indigo-500/15 border border-indigo-500/25 text-indigo-700 dark:text-indigo-300',
    solidIconBox: 'bg-white/20 border border-white/30 text-white',
    closeTone: 'text-current',
  },
};

function renderDefaultIcon(color) {
  const props = { size: 17, strokeWidth: 1.75 };
  if (color === 'success') return <CheckCircle2 {...props} />;
  if (color === 'warning') return <AlertTriangle {...props} />;
  if (color === 'danger') return <XCircle {...props} />;
  return <Info {...props} />;
}

/**
 * Organic Modern frosted alert banner supporting solid gradient, soft frosted,
 * outline frosted, and glass variants with optional status icons and dismiss button.
 */
const Alerts = ({
  variant = 'solid',
  color = 'primary',
  title,
  children,
  withIcon = false,
  icon,
  onClose,
  className = '',
  ...props
}) => {
  const palette = COLOR_MAP[color] || COLOR_MAP.primary;
  const surfaceClass = palette[variant] ?? palette.solid;
  const iconWrapClass = variant === 'solid' ? palette.solidIconBox : palette.iconBox;

  return (
    <div
      role="alert"
      className={cx(
        'rounded-2xl p-4 text-sm flex items-start gap-3 ltr:text-left rtl:text-right transition duration-200',
        surfaceClass,
        className
      )}
      {...props}
    >
      {withIcon && (
        <span
          className={cx(
            'w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5',
            iconWrapClass
          )}
        >
          {icon || renderDefaultIcon(color)}
        </span>
      )}

      <div className="flex-1 min-w-0">
        {title && <div className="font-semibold leading-snug mb-0.5">{title}</div>}
        {children && <div className="text-xs sm:text-sm leading-relaxed opacity-90">{children}</div>}
      </div>

      {onClose && (
        <Button
          iconOnly
          leftIcon={<X size={15} strokeWidth={1.75} />}
          variant="ghost"
          color="secondary"
          size="xs"
          rounded="full"
          onClick={onClose}
          aria-label="Dismiss"
          className={cx('shrink-0 opacity-80 hover:opacity-100', palette.closeTone)}
        />
      )}
    </div>
  );
};

export default Alerts;
