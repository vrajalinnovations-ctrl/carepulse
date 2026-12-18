import { motion } from 'framer-motion';
import { cx, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const palette = {
  primary: 'text-primary',
  secondary: 'text-stone-500 dark:text-stone-400',
  success: 'text-emerald-500',
  emerald: 'text-emerald-500',
  danger: 'text-rose-500',
  rose: 'text-rose-500',
  warning: 'text-amber-500',
  amber: 'text-amber-500',
  info: 'text-cyan-500',
  cyan: 'text-cyan-500',
  purple: 'text-violet-500',
  pink: 'text-pink-500',
  teal: 'text-teal-500',
  indigo: 'text-indigo-500',
};

const sizeClasses = {
  xs: { box: 'w-4 h-4', wide: 'w-7 h-4', dot: 'w-1 h-1', bar: 'w-0.5', gap: 'gap-0.5' },
  sm: { box: 'w-5 h-5', wide: 'w-9 h-4', dot: 'w-1.5 h-1.5', bar: 'w-1', gap: 'gap-0.5' },
  md: { box: 'w-6 h-6', wide: 'w-11 h-5', dot: 'w-1.5 h-1.5', bar: 'w-1', gap: 'gap-1' },
  lg: { box: 'w-8 h-8', wide: 'w-14 h-6', dot: 'w-2 h-2', bar: 'w-1.5', gap: 'gap-1' },
  xl: { box: 'w-10 h-10', wide: 'w-16 h-8', dot: 'w-2.5 h-2.5', bar: 'w-1.5', gap: 'gap-1.5' },
};

const Spinner = ({
  type = 'ring',
  color = 'primary',
  size = 'md',
  speed = 1,
  label,
  showLabel = false,
  className = '',
}) => {
  const sz = sizeClasses[size] || sizeClasses.md;
  const colorCls = palette[color] || palette.primary;
  const safeSpeed = Math.max(0.25, Number(speed) || 1);

  const labelNode = showLabel && (
    <span className={cx('text-xs sm:text-sm font-medium', ORGANIC_SURFACES.textPrimary)}>
      {label ?? 'Loading...'}
    </span>
  );

  const spinLoop = (dur = 1, reverse = false) => ({
    rotate: reverse ? -360 : 360,
    transition: { duration: dur / safeSpeed, ease: 'linear', repeat: Infinity },
  });

  const render = {
    ring: () => (
      <div className={cx('relative', sz.box, colorCls)}>
        <div className="absolute inset-0 rounded-full border-2 border-current opacity-20" />
        <motion.div
          animate={spinLoop(0.95)}
          className="absolute inset-0 rounded-full border-2 border-current border-t-transparent drop-shadow-xs"
        />
      </div>
    ),

    'dual-ring': () => (
      <div className={cx('relative', sz.box, colorCls)}>
        <motion.div
          animate={spinLoop(1)}
          className="absolute inset-0 rounded-full border-2 border-current border-t-transparent"
        />
        <motion.div
          animate={spinLoop(1.1, true)}
          className="absolute inset-1 rounded-full border-2 border-current border-b-transparent opacity-60"
        />
      </div>
    ),

    hologram: () => (
      <div className={cx('relative', sz.box, colorCls)}>
        {[0, 0.4, 0.8].map((delay, i) => (
          <motion.span
            key={i}
            initial={{ scale: 0.55, opacity: 0.85 }}
            animate={{ scale: 1.35, opacity: 0 }}
            transition={{
              duration: 1.8 / safeSpeed,
              delay: delay / safeSpeed,
              ease: 'easeOut',
              repeat: Infinity,
            }}
            className="absolute inset-0 rounded-xl border border-current"
          />
        ))}
      </div>
    ),

    dots: () => (
      <div className={cx('flex items-center', sz.gap, colorCls)}>
        {[0, 0.15, 0.3].map((delay, i) => (
          <motion.span
            key={i}
            animate={{ scale: [0.4, 1, 0.4], opacity: [0.35, 1, 0.35] }}
            transition={{
              duration: 1 / safeSpeed,
              delay: delay / safeSpeed,
              ease: 'easeInOut',
              repeat: Infinity,
            }}
            className={cx('rounded-full bg-current', sz.dot)}
          />
        ))}
      </div>
    ),

    bounce: () => (
      <div className={cx('flex items-center', sz.box, sz.gap, 'justify-center', colorCls)}>
        {[0, 0.12, 0.24].map((delay, i) => (
          <motion.span
            key={i}
            animate={{ y: [3, -4, 3] }}
            transition={{
              duration: 0.85 / safeSpeed,
              delay: delay / safeSpeed,
              ease: 'easeInOut',
              repeat: Infinity,
            }}
            className={cx('rounded-full bg-current', sz.dot)}
          />
        ))}
      </div>
    ),

    stock: () => (
      <div className={cx('flex items-end justify-center', sz.box, sz.gap, colorCls)}>
        {[0.4, 0.75, 0.5, 0.9, 0.65].map((h, i) => (
          <motion.span
            key={i}
            animate={{ scaleY: [0.35, h, 0.45] }}
            transition={{
              duration: 1.1 / safeSpeed,
              delay: (i * 0.08) / safeSpeed,
              ease: 'easeInOut',
              repeat: Infinity,
            }}
            className={cx('h-full rounded-t-sm bg-current origin-bottom', sz.bar)}
          />
        ))}
      </div>
    ),

    neural: () => (
      <svg viewBox="0 0 36 36" className={cx(sz.box, colorCls)} fill="none">
        <line x1="8" y1="9" x2="18" y2="18" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.35" />
        <line x1="18" y1="18" x2="28" y2="27" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.35" />
        <line x1="28" y1="9" x2="18" y2="18" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.25" />
        {[
          { cx: 8, cy: 9, d: 0 },
          { cx: 18, cy: 18, d: 0.18 },
          { cx: 28, cy: 27, d: 0.36 },
          { cx: 28, cy: 9, d: 0.25 },
        ].map((n, i) => (
          <motion.circle
            key={i}
            cx={n.cx}
            cy={n.cy}
            r="3"
            fill="currentColor"
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 1.2 / safeSpeed, delay: n.d / safeSpeed, repeat: Infinity }}
          />
        ))}
      </svg>
    ),

    wave: () => (
      <div className={cx('flex items-center justify-center', sz.box, sz.gap, colorCls)}>
        {[0, 0.1, 0.2, 0.3].map((delay, i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
            transition={{
              duration: 0.9 / safeSpeed,
              delay: delay / safeSpeed,
              ease: 'easeInOut',
              repeat: Infinity,
            }}
            className={cx('rounded-full bg-current', sz.dot)}
          />
        ))}
      </div>
    ),

    pulseBars: () => (
      <div className={cx('flex items-end justify-center', sz.box, sz.gap, colorCls)}>
        {[0.55, 0.85, 0.65, 0.95].map((h, i) => (
          <motion.span
            key={i}
            animate={{ scaleY: [0.3, h, 0.3] }}
            transition={{
              duration: 0.85 / safeSpeed,
              delay: (i * 0.12) / safeSpeed,
              ease: 'easeInOut',
              repeat: Infinity,
            }}
            className={cx('h-full rounded-full bg-current origin-bottom', sz.bar)}
          />
        ))}
      </div>
    ),

    modernStock: () => (
      <div className={cx('flex items-end justify-center', sz.box, sz.gap, colorCls)}>
        {[0.4, 0.8, 0.55, 1, 0.7].map((h, i) => (
          <motion.span
            key={i}
            animate={{ scaleY: [0.35, h, 0.35], opacity: [0.45, 1, 0.45] }}
            transition={{
              duration: 1.3 / safeSpeed,
              delay: (i * 0.12) / safeSpeed,
              ease: 'easeInOut',
              repeat: Infinity,
            }}
            className={cx('h-full rounded-full bg-current origin-bottom drop-shadow-xs', sz.bar)}
          />
        ))}
      </div>
    ),

    bars: () => (
      <div className={cx('flex items-center justify-center', sz.box, sz.gap, colorCls)}>
        {[0, 0.08, 0.16, 0.24].map((delay, i) => (
          <motion.span
            key={i}
            animate={{ scaleY: [0.3, 1, 0.3] }}
            transition={{
              duration: 0.95 / safeSpeed,
              delay: delay / safeSpeed,
              ease: 'easeInOut',
              repeat: Infinity,
            }}
            className={cx('h-full rounded-sm bg-current', sz.bar)}
          />
        ))}
      </div>
    ),

    pulse: () => (
      <div className={cx('relative', sz.box, colorCls)}>
        <div className="absolute inset-0 rounded-full bg-current opacity-30" />
        <motion.div
          animate={{ scale: [0.65, 1, 0.65], opacity: [0.95, 0.35, 0.95] }}
          transition={{ duration: 1.2 / safeSpeed, ease: 'easeInOut', repeat: Infinity }}
          className="absolute inset-0 rounded-full bg-current"
        />
      </div>
    ),

    ripple: () => (
      <div className={cx('relative', sz.box, colorCls)}>
        {[0, 0.45].map((delay, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0.35, opacity: 0.9 }}
            animate={{ scale: 1.15, opacity: 0 }}
            transition={{
              duration: 1.4 / safeSpeed,
              delay: delay / safeSpeed,
              ease: 'easeOut',
              repeat: Infinity,
            }}
            className="absolute inset-0 rounded-full border-2 border-current"
          />
        ))}
      </div>
    ),

    cube: () => (
      <motion.div
        animate={{ rotateX: [0, 180, 180], rotateY: [0, 0, 180] }}
        transition={{ duration: 1.3 / safeSpeed, ease: 'easeInOut', repeat: Infinity }}
        className={cx(sz.box, colorCls, 'rounded-md bg-current opacity-90')}
      />
    ),

    grid: () => (
      <div className={cx('grid grid-cols-3 grid-rows-3 gap-0.5', sz.box, colorCls)}>
        {Array.from({ length: 9 }).map((_, i) => (
          <motion.span
            key={i}
            animate={{ opacity: [0.25, 1, 0.25], scale: [0.85, 1, 0.85] }}
            transition={{
              duration: 1.1 / safeSpeed,
              delay: (i * 0.08) / safeSpeed,
              ease: 'easeInOut',
              repeat: Infinity,
            }}
            className="w-full h-full rounded-xs bg-current"
          />
        ))}
      </div>
    ),

    matrix: () => (
      <div className={cx('relative overflow-hidden flex items-stretch justify-between', sz.box, colorCls)}>
        {[0, 0.15, 0.3, 0.45].map((delay, i) => (
          <motion.span
            key={i}
            initial={{ y: '-100%', opacity: 0 }}
            animate={{ y: '140%', opacity: [0, 1, 0] }}
            transition={{
              duration: 1 / safeSpeed,
              delay: delay / safeSpeed,
              ease: 'linear',
              repeat: Infinity,
            }}
            className="w-0.5 h-1/2 rounded-full bg-current"
          />
        ))}
      </div>
    ),

    orbit: () => (
      <div className={cx('relative', sz.box, colorCls)}>
        <div className="absolute inset-0 rounded-full border-2 border-current opacity-20" />
        <motion.div animate={spinLoop(1.15)} className="absolute inset-0">
          <span className={cx('absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current', sz.dot)} />
        </motion.div>
      </div>
    ),

    comet: () => (
      <div className={cx('relative', sz.box, colorCls)}>
        <div className="absolute inset-0 rounded-full border-2 border-current opacity-15" />
        <motion.div animate={spinLoop(0.9)} className="absolute inset-0 rounded-full border-2 border-current border-t-transparent border-e-transparent drop-shadow-xs">
          <span className={cx('absolute right-0.5 top-0.5 rounded-full bg-current', sz.dot)} />
        </motion.div>
      </div>
    ),

    hourglass: () => (
      <motion.svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ rotate: [0, 180, 180, 360] }}
        transition={{ duration: 1.8 / safeSpeed, ease: 'easeInOut', repeat: Infinity }}
        className={cx(sz.box, colorCls)}
      >
        <path d="M5 4h14l-5 8 5 8H5l5-8-5-8Z" />
      </motion.svg>
    ),

    infinity: () => (
      <svg viewBox="0 0 44 24" fill="none" className={cx(sz.wide, colorCls)}>
        <path
          d="M14 6c-3.3 0-6 2.7-6 6s2.7 6 6 6c4.5 0 7.5-6 8-6s3.5 6 8 6c3.3 0 6-2.7 6-6s-2.7-6-6-6c-4.5 0-7.5 6-8 6s-3.5-6-8-6Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeOpacity="0.22"
        />
        <motion.path
          d="M14 6c-3.3 0-6 2.7-6 6s2.7 6 6 6c4.5 0 7.5-6 8-6s3.5 6 8 6c3.3 0 6-2.7 6-6s-2.7-6-6-6c-4.5 0-7.5 6-8 6s-3.5-6-8-6Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="18 54"
          animate={{ strokeDashoffset: [0, -72] }}
          transition={{ duration: 1.6 / safeSpeed, ease: 'linear', repeat: Infinity }}
        />
      </svg>
    ),

    'circle-dots': () => (
      <motion.svg viewBox="0 0 32 32" animate={spinLoop(1.4)} className={cx(sz.box, colorCls)}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
          <g key={deg} transform={`rotate(${deg} 16 16)`}>
            <circle cx="16" cy="4.5" r="2.2" fill="currentColor" fillOpacity={0.25 + i * 0.1} />
          </g>
        ))}
      </motion.svg>
    ),

    arc: () => (
      <motion.svg viewBox="0 0 32 32" fill="none" animate={spinLoop(0.8)} className={cx(sz.box, colorCls)}>
        <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="3" strokeOpacity="0.15" />
        <path d="M16 4 A12 12 0 0 1 28 16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </motion.svg>
    ),

    radar: () => (
      <div className={cx('relative', sz.box, colorCls)}>
        <div className="absolute inset-0 rounded-full border-2 border-current opacity-20" />
        <div className="absolute inset-1.5 rounded-full border border-current opacity-20" />
        <motion.div
          animate={spinLoop(1.1)}
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-current"
        />
        <span className="absolute inset-0 m-auto w-1.5 h-1.5 rounded-full bg-current" />
      </div>
    ),

    helix: () => (
      <div className={cx('flex items-center justify-center', sz.wide, sz.gap, colorCls)}>
        {[0, 0.15, 0.3, 0.45, 0.6].map((delay, i) => (
          <motion.span
            key={i}
            animate={{ y: [-4, 4, -4], scale: [0.8, 1.15, 0.8], opacity: [0.45, 1, 0.45] }}
            transition={{
              duration: 1.1 / safeSpeed,
              delay: delay / safeSpeed,
              ease: 'easeInOut',
              repeat: Infinity,
            }}
            className={cx('rounded-full bg-current', sz.dot)}
          />
        ))}
      </div>
    ),

    aurora: () => (
      <div className={cx('relative overflow-hidden rounded-full bg-current/15', sz.wide, colorCls)}>
        <motion.div
          animate={{ x: ['-100%', '150%'] }}
          transition={{ duration: 1.5 / safeSpeed, ease: 'easeInOut', repeat: Infinity }}
          className="h-full w-1/2 rounded-full bg-current opacity-80 blur-xs"
        />
      </div>
    ),
  };

  const View = render[type] || render.ring;

  return (
    <div className={cx('inline-flex items-center gap-2.5', className)} role="status" aria-live="polite">
      {View()}
      {labelNode}
    </div>
  );
};

export default Spinner;
