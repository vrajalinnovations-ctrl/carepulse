import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  AlertTriangle,
  Info,
  XCircle,
  X,
  Loader2,
  Bell,
} from 'lucide-react';
import { useToast } from '../../context/toast-context';
import { useTheme } from '../../context/theme-context';
import { cx, POPOVER_TRANSITION, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const TOAST_ICONS = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
  loading: Loader2,
  default: Bell,
};

const TOAST_STYLES = {
  success: {
    iconColor: 'text-emerald-600 dark:text-emerald-300',
    iconBg: 'bg-emerald-500/15 border-emerald-500/35 shadow-sm shadow-emerald-500/20',
    cardBorder: 'border-emerald-500/35 shadow-xl shadow-emerald-500/15',
    progressText: 'text-emerald-500 dark:text-emerald-400',
    defaultTitle: 'Success',
  },
  error: {
    iconColor: 'text-rose-600 dark:text-rose-300',
    iconBg: 'bg-rose-500/15 border-rose-500/35 shadow-sm shadow-rose-500/20',
    cardBorder: 'border-rose-500/35 shadow-xl shadow-rose-500/15',
    progressText: 'text-rose-500 dark:text-rose-400',
    defaultTitle: 'Error alert',
  },
  warning: {
    iconColor: 'text-amber-600 dark:text-amber-300',
    iconBg: 'bg-amber-500/15 border-amber-500/35 shadow-sm shadow-amber-500/20',
    cardBorder: 'border-amber-500/35 shadow-xl shadow-amber-500/15',
    progressText: 'text-amber-500 dark:text-amber-400',
    defaultTitle: 'Warning',
  },
  info: {
    iconColor: 'text-cyan-600 dark:text-cyan-300',
    iconBg: 'bg-cyan-500/15 border-cyan-500/35 shadow-sm shadow-cyan-500/20',
    cardBorder: 'border-cyan-500/35 shadow-xl shadow-cyan-500/15',
    progressText: 'text-cyan-500 dark:text-cyan-400',
    defaultTitle: 'Information',
  },
  loading: {
    iconColor: 'text-primary-700 dark:text-primary-300',
    iconBg: 'bg-primary/15 border-primary/35 shadow-sm shadow-primary/20',
    cardBorder: 'border-primary/40 shadow-xl shadow-primary/20',
    progressText: 'text-primary',
    defaultTitle: 'Processing request',
  },
  default: {
    iconColor: 'text-stone-600 dark:text-stone-300',
    iconBg: 'bg-white/60 dark:bg-white/10 border-white/75 dark:border-white/15',
    cardBorder: 'border-white/70 dark:border-white/15 shadow-xl shadow-stone-900/15 dark:shadow-black/60',
    progressText: 'text-stone-500 dark:text-stone-400',
    defaultTitle: 'Notification',
  },
};

const POSITION_CLASSES = {
  'top-right': 'top-5 right-5 items-end',
  'top-center': 'top-5 left-1/2 -translate-x-1/2 items-center',
  'top-left': 'top-5 left-5 items-start',
  'bottom-right': 'bottom-5 right-5 items-end',
  'bottom-center': 'bottom-5 left-1/2 -translate-x-1/2 items-center',
  'bottom-left': 'bottom-5 left-5 items-start',
};

const ToastItem = ({ toast, onDismiss, isTop }) => {
  const { id, type = 'default', title, message, duration = 4000, action, dismissible } = toast;
  const tone = TOAST_STYLES[type] || TOAST_STYLES.default;
  const IconComponent = TOAST_ICONS[type] || TOAST_ICONS.default;

  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(100);
  const remainingTimeRef = useRef(duration);
  const lastTickRef = useRef(0);

  const isFiniteDuration = duration > 0 && duration !== Infinity;

  useEffect(() => {
    if (!isFiniteDuration) return;

    lastTickRef.current = Date.now();
    const interval = setInterval(() => {
      if (!paused) {
        const now = Date.now();
        const delta = now - lastTickRef.current;
        lastTickRef.current = now;

        remainingTimeRef.current = Math.max(0, remainingTimeRef.current - delta);
        const nextProgress = Math.max(0, (remainingTimeRef.current / duration) * 100);
        setProgress(nextProgress);

        if (remainingTimeRef.current <= 0) {
          clearInterval(interval);
          onDismiss(id);
        }
      } else {
        lastTickRef.current = Date.now();
      }
    }, 40);

    return () => clearInterval(interval);
  }, [id, duration, isFiniteDuration, paused, onDismiss]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: isTop ? -12 : 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.16 } }}
      transition={POPOVER_TRANSITION}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        lastTickRef.current = Date.now();
        setPaused(false);
      }}
      className={cx(
        'pointer-events-auto relative w-80 sm:w-96 max-w-full rounded-2xl border backdrop-blur-2xl overflow-hidden',
        'bg-white/75 dark:bg-stone-950/80',
        ORGANIC_SURFACES.glassRim,
        tone.cardBorder
      )}
    >
      <div className="p-3.5 sm:p-4 flex items-start gap-3">
        {/* Status Icon */}
        <div
          className={cx(
            'w-9 h-9 rounded-full flex items-center justify-center shrink-0 border',
            tone.iconBg,
            tone.iconColor
          )}
        >
          <IconComponent
            size={16}
            strokeWidth={1.75}
            className={type === 'loading' ? 'animate-spin' : ''}
          />
        </div>

        {/* Content Body */}
        <div className="flex-1 min-w-0 pt-0.5">
          <h4 className={cx('text-xs sm:text-sm font-medium tracking-tight truncate', ORGANIC_SURFACES.textPrimary)}>
            {title || tone.defaultTitle}
          </h4>
          {message && (
            <p className={cx('text-xs mt-0.5 leading-relaxed break-words', ORGANIC_SURFACES.textSecondary)}>
              {message}
            </p>
          )}

          {/* Action Pill */}
          {action && (
            <div className="mt-2.5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  action.onClick?.();
                  onDismiss(id);
                }}
                className={cx(
                  'px-3 py-1 text-xs font-medium rounded-full border backdrop-blur-md transition-colors cursor-pointer',
                  'bg-primary/15 border-primary/30 text-primary-700 dark:text-primary-300 hover:bg-primary/25'
                )}
              >
                {action.label}
              </button>
            </div>
          )}
        </div>

        {/* Dismiss Button */}
        {dismissible && (
          <button
            type="button"
            onClick={() => onDismiss(id)}
            aria-label="Dismiss toast"
            className={cx(
              'w-7 h-7 rounded-full inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer',
              ORGANIC_SURFACES.textMuted,
              'hover:text-stone-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/10'
            )}
          >
            <X size={14} strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* SVG Duration Progress Bar */}
      {isFiniteDuration && (
        <div className="h-0.5 w-full bg-stone-200/60 dark:bg-white/10 overflow-hidden">
          <svg
            viewBox="0 0 100 2"
            preserveAspectRatio="none"
            className={cx('block w-full h-full', tone.progressText)}
            aria-hidden="true"
          >
            <rect x="0" y="0" width={progress} height="2" fill="currentColor" />
          </svg>
        </div>
      )}
    </motion.div>
  );
};

export const Toaster = ({ position: propPosition }) => {
  const { toasts, dismissToast, position: contextPosition } = useToast();
  const { direction } = useTheme();

  const activePosition = propPosition || contextPosition || 'top-right';
  const isTop = activePosition.startsWith('top');
  const positionClass = POSITION_CLASSES[activePosition] || POSITION_CLASSES['top-right'];

  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      dir={direction}
      aria-live="polite"
      className={cx(
        'fixed z-50 pointer-events-none flex flex-col gap-2.5 max-w-full px-3',
        positionClass
      )}
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            onDismiss={dismissToast}
            isTop={isTop}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default Toaster;
