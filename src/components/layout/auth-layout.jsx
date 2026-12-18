import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import Card from '../ui/card';
import logoSm from '../../assets/logo/logo-sm.png';
import heroGraphic from '../../assets/logo/hero-graphic.png';
import { cx, EASE_ORGANIC, FONT_DISPLAY, ORGANIC_SURFACES } from '../../lib/ui-helpers';

/**
 * Single frosted split card for authentication routes: clean form on start side, visual showcase on end side.
 */
export default function AuthLayout({
  children,
  backTo = '/',
  backLabel = 'Back',
  afterCard = null,
}) {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex items-center justify-center p-4 sm:p-6 lg:p-10 transition-colors duration-200 overflow-hidden">
      {/* Subtle Ambient Primary Aura */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-stone-100/50 to-transparent dark:from-primary/15 dark:via-stone-950 dark:to-stone-950" />
        <div className="absolute -top-24 -start-24 w-80 h-80 scale-125 rounded-full bg-primary/15 dark:bg-primary/15 blur-3xl opacity-55" />
        <div className="absolute -bottom-24 -end-16 w-80 h-80 scale-125 rounded-full bg-primary/15 dark:bg-primary/10 blur-3xl opacity-45" />
      </div>

      {/* Centered Card Wrapper with Backlit Glass Glow */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_ORGANIC }}
        className="relative z-10 w-full max-w-5xl"
      >
        <div
          className="hidden lg:block absolute inset-x-16 -inset-y-4 rounded-full bg-primary/15 blur-3xl opacity-60 pointer-events-none"
          aria-hidden="true"
        />

        <Card
          padding="p-0"
          className="relative w-full overflow-hidden rounded-3xl shadow-2xl shadow-stone-900/10 dark:shadow-black/60"
          innerClassName="grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Left: Form Column */}
          <div className="lg:col-span-6 p-6 sm:p-9 lg:p-10 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-3 mb-8">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="inline-flex items-center gap-2.5 select-none cursor-pointer text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
              >
                <img src={logoSm} alt="PulseCare" className="w-7 h-7 object-contain shrink-0" />
                <span
                  className={cx(
                    'text-lg font-semibold tracking-tight leading-none',
                    FONT_DISPLAY,
                    ORGANIC_SURFACES.textPrimary
                  )}
                >
                  PulseCare
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate(backTo)}
                className={cx(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary backdrop-blur-md',
                  ORGANIC_SURFACES.raised,
                  ORGANIC_SURFACES.hairline,
                  ORGANIC_SURFACES.textSecondary,
                  'hover:border-primary/40 hover:text-primary-700 dark:hover:text-primary-300'
                )}
              >
                <ArrowLeft size={14} strokeWidth={1.6} className="rtl:rotate-180" />
                <span>{backLabel}</span>
              </button>
            </div>

            <div className="w-full max-w-md mx-auto flex-1 flex flex-col justify-center">
              {children}
            </div>
          </div>

          {/* Right: Inset Sculpted Frosted Visual Stage */}
          <div className="hidden lg:flex lg:col-span-6 p-3.5">
            <div
              className={cx(
                'relative w-full h-full min-h-96 rounded-2xl border overflow-hidden flex items-center justify-center p-6',
                'bg-linear-to-br from-primary/20 via-primary/5 to-white/40 dark:from-primary/25 dark:via-primary/10 dark:to-stone-950/70',
                'border-white/75 dark:border-white/15 ring-1 ring-inset ring-white/60 dark:ring-white/10 shadow-inner'
              )}
            >
              {/* Ambient Stage Light */}
              <div
                className="absolute -top-12 -end-12 w-56 h-56 rounded-full bg-primary/30 blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-12 -start-12 w-56 h-56 rounded-full bg-primary-400/20 blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Subtle Orbital Hairline Rings */}
              <div
                className="absolute w-80 h-80 rounded-full border border-white/40 dark:border-white/10 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute w-60 h-60 rounded-full border border-primary/25 pointer-events-none"
                aria-hidden="true"
              />

              {/* Floating Transparent Artwork */}
              <motion.img
                src={heroGraphic}
                alt="PulseCare clinical telemetry"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-full max-w-md h-80 object-contain scale-105 drop-shadow-2xl select-none"
              />
            </div>
          </div>
        </Card>
      </motion.div>

      {afterCard}
    </div>
  );
}
