import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartPulse } from 'lucide-react';
import { useTheme } from '../../context/theme-context';
import {
  cx,
  EASE_ORGANIC,
  FONT_DISPLAY,
  FONT_MONO,
  ORGANIC_SURFACES,
} from '../../lib/ui-helpers';

export const InitialLoader = ({ isLoading, onComplete }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [progress, setProgress] = useState(12);
  const [statusMessage, setStatusMessage] = useState('Initializing clinical core...');

  useEffect(() => {
    if (!isLoading) return;

    const timers = [
      setTimeout(() => {
        setProgress(48);
        setStatusMessage('Syncing bedside telemetry...');
      }, 450),
      setTimeout(() => {
        setProgress(84);
        setStatusMessage('Verifying ward & EHR streams...');
      }, 1050),
      setTimeout(() => {
        setProgress(100);
        setStatusMessage('Clinical environment ready');
      }, 1600),
      setTimeout(() => {
        onComplete?.();
      }, 2150),
    ];

    return () => {
      timers.forEach((id) => clearTimeout(id));
    };
  }, [isLoading, onComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="pulsecare-initial-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.015 }}
          transition={{ duration: 0.45, ease: EASE_ORGANIC }}
          className={cx(
            'fixed inset-0 z-50 flex flex-col items-center justify-center p-6 select-none overflow-hidden',
            isDark ? 'bg-stone-950 text-stone-100' : 'bg-stone-50 text-stone-900'
          )}
        >
          {/* Ambient Glow Layers */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent dark:from-primary/10 dark:via-stone-950 dark:to-stone-950" />
            <div className="absolute -top-24 -start-24 w-80 h-80 scale-125 rounded-full bg-primary/15 dark:bg-primary/10 blur-3xl opacity-55" />
            <div className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 scale-125 rounded-full bg-primary/15 dark:bg-primary/15 blur-3xl opacity-45" />
            <div className="absolute -bottom-24 -end-16 w-72 h-72 scale-125 rounded-full bg-primary/10 dark:bg-primary/10 blur-3xl opacity-45" />
          </div>

          {/* Centered Editorial Glass Composition */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_ORGANIC }}
            className="relative z-10 w-full max-w-md flex flex-col items-center text-center"
          >
            {/* Concentric Orbital Emblem */}
            <div className="relative w-28 h-28 flex items-center justify-center mb-7">
              <motion.div
                animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.15, 0.35] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-full bg-primary/20 blur-xl"
              />

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-primary/25 border-t-primary/70"
              />

              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-2.5 rounded-full border border-primary/15 border-b-primary/50"
              />

              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className={cx(
                  'relative w-16 h-16 rounded-full border flex items-center justify-center backdrop-blur-2xl shadow-lg shadow-primary/20',
                  ORGANIC_SURFACES.card,
                  ORGANIC_SURFACES.hairlineStrong,
                  ORGANIC_SURFACES.glassRim
                )}
              >
                <HeartPulse className="w-7 h-7 text-primary" strokeWidth={1.75} />
              </motion.div>
            </div>

            {/* Brand Wordmark */}
            <div className="space-y-1.5 mb-7">
              <div className="inline-flex items-center gap-2.5">
                <span className={cx('text-3xl font-semibold tracking-tight', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
                  PulseCare
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/15 text-primary border border-primary/30">
                  Clinical OS
                </span>
              </div>
              <p className={cx('text-xs sm:text-sm', ORGANIC_SURFACES.textSecondary)}>
                Hospital Operations &amp; Telemetry Command
              </p>
            </div>

            {/* Frosted Telemetry Bar Capsule */}
            <div
              className={cx(
                'w-full rounded-3xl border p-5 space-y-4 backdrop-blur-2xl',
                ORGANIC_SURFACES.card,
                ORGANIC_SURFACES.hairline,
                ORGANIC_SURFACES.glassRim,
                ORGANIC_SURFACES.popoverShadow
              )}
            >
              {/* Animated SVG ECG Path */}
              <div className={cx('w-full h-11 rounded-2xl border px-3 flex items-center justify-center overflow-hidden', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
                <svg
                  viewBox="0 0 260 40"
                  className="w-full h-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d="M0,20 L60,20 L70,16 L76,24 L84,20 L108,20 L116,6 L124,34 L134,3 L142,27 L150,16 L158,20 L195,20 L205,16 L211,24 L219,20 L260,20"
                    className="opacity-20"
                  />
                  <motion.path
                    d="M0,20 L60,20 L70,16 L76,24 L84,20 L108,20 L116,6 L124,34 L134,3 L142,27 L150,16 L158,20 L195,20 L205,16 L211,24 L219,20 L260,20"
                    initial={{ pathLength: 0, pathOffset: 0 }}
                    animate={{ pathLength: [0.15, 0.5, 0.15], pathOffset: [0, 0.55, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </svg>
              </div>

              {/* Hairline Progress Track */}
              <div className="space-y-2">
                <div
                  className={cx(
                    'w-full h-1.5 rounded-full overflow-hidden border',
                    ORGANIC_SURFACES.raised,
                    ORGANIC_SURFACES.hairline
                  )}
                >
                  <motion.div
                    className="h-full bg-primary rounded-full shadow-xs shadow-primary/40"
                    initial={{ width: '12%' }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.4, ease: EASE_ORGANIC }}
                  />
                </div>

                {/* Live Step Caption + Percentage */}
                <div className="flex items-center justify-between text-xs gap-3">
                  <span className={cx('truncate', ORGANIC_SURFACES.textSecondary)}>
                    {statusMessage}
                  </span>
                  <span className={cx('text-primary font-semibold tabular-nums shrink-0', FONT_MONO)}>
                    {progress}%
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default InitialLoader;
