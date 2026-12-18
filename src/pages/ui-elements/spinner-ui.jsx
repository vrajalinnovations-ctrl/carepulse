import { useState } from 'react';
import { Home } from 'lucide-react';
import Card from '../../components/ui/card';
import Spinner from '../../components/ui/spinner';
import Breadcrumb from '../../components/ui/breadcrumbs';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const COLORS = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal', 'indigo'];

const ALL_TYPES = [
  { type: 'ring', label: 'Ring', color: 'primary' },
  { type: 'dual-ring', label: 'Dual ring', color: 'indigo' },
  { type: 'dots', label: 'Dots', color: 'emerald' },
  { type: 'bars', label: 'Bars', color: 'amber' },
  { type: 'pulse', label: 'Pulse', color: 'rose' },
  { type: 'ripple', label: 'Ripple', color: 'cyan' },
  { type: 'wave', label: 'Wave', color: 'purple' },
  { type: 'bounce', label: 'Bounce', color: 'pink' },
  { type: 'grid', label: 'Grid', color: 'teal' },
  { type: 'orbit', label: 'Orbit', color: 'primary' },
  { type: 'comet', label: 'Comet', color: 'indigo' },
  { type: 'hourglass', label: 'Hourglass', color: 'amber' },
  { type: 'infinity', label: 'Infinity', color: 'cyan' },
  { type: 'circle-dots', label: 'Circle dots', color: 'purple' },
  { type: 'arc', label: 'Arc', color: 'rose' },
  { type: 'radar', label: 'Radar', color: 'emerald' },
  { type: 'helix', label: 'Helix', color: 'teal' },
  { type: 'aurora', label: 'Aurora', color: 'indigo' },
  { type: 'hologram', label: 'Hologram', color: 'primary' },
  { type: 'neural', label: 'Neural', color: 'rose' },
  { type: 'stock', label: 'Stock', color: 'emerald' },
  { type: 'pulseBars', label: 'Pulse bars', color: 'warning' },
  { type: 'modernStock', label: 'Telemetry bars', color: 'cyan' },
  { type: 'matrix', label: 'Matrix', color: 'purple' },
];

const SIZES = [
  { size: 'xs', px: '16px' },
  { size: 'sm', px: '20px' },
  { size: 'md', px: '24px' },
  { size: 'lg', px: '32px' },
  { size: 'xl', px: '40px' },
];

const SpinnerUi = () => {
  const [selectedType, setSelectedType] = useState('dual-ring');
  const [selectedColor, setSelectedColor] = useState('primary');
  const [selectedSpeed, setSelectedSpeed] = useState(1);

  return (
    <div className="px-4 sm:px-5 lg:px-6 pt-4 sm:pt-5 pb-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1
            className={cx(
              FONT_DISPLAY,
              'text-2xl sm:text-3xl font-medium tracking-tight leading-tight',
              ORGANIC_SURFACES.textPrimary
            )}
          >
            Spinners & loaders
          </h1>
          <p className={cx('text-sm mt-1', ORGANIC_SURFACES.textMuted)}>
            24 GPU-friendly Framer Motion & SVG clinical activity indicators without inline styles
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'Spinner' },
          ]}
        />
      </div>

      {/* 01: All Animation Types Gallery */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div>
            <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
              Animation styles gallery
            </h2>
            <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
              Click any loader tile to inspect it in the live customizer below
            </p>
          </div>
          <span
            className={cx(
              FONT_MONO,
              'text-xs font-medium px-2.5 py-1 rounded-full bg-primary/15 text-primary-700 dark:text-primary-300 border border-primary/25 w-fit'
            )}
          >
            24 animations
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {ALL_TYPES.map(({ type, label, color }) => {
            const isSelected = selectedType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={cx(
                  'flex flex-col items-center justify-center p-4 rounded-2xl border backdrop-blur-xl transition duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
                  ORGANIC_SURFACES.glassRim,
                  isSelected
                    ? 'border-primary bg-primary/15 shadow-md shadow-primary/15'
                    : 'border-white/70 dark:border-white/10 bg-white/40 dark:bg-white/5 hover:bg-white/65 dark:hover:bg-white/10 hover:border-primary/40'
                )}
              >
                <div className="h-12 flex items-center justify-center">
                  <Spinner type={type} color={color} size="md" />
                </div>
                <span className={cx('text-xs font-medium mt-2 text-center', ORGANIC_SURFACES.textPrimary)}>
                  {label}
                </span>
                <span className={cx(FONT_MONO, 'text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                  {type}
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      {/* 02: Interactive Live Preview Playground */}
      <Card>
        <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
          Interactive customizer
        </h2>
        <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
          Preview any spinner type with real-time theme color and animation speed adjustments
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5 items-center">
          {/* Live Preview Box */}
          <div
            className={cx(
              'flex flex-col items-center justify-center p-8 rounded-2xl border backdrop-blur-xl min-h-48',
              'bg-white/45 dark:bg-white/5 border-white/70 dark:border-white/10',
              ORGANIC_SURFACES.glassRim
            )}
          >
            <Spinner type={selectedType} color={selectedColor} size="xl" speed={selectedSpeed} />
            <div className="mt-5 text-center">
              <span
                className={cx(
                  FONT_MONO,
                  'text-xs font-medium px-3 py-1 rounded-full border backdrop-blur-md tabular-nums',
                  'bg-white/70 dark:bg-white/10 border-white/80 dark:border-white/15',
                  ORGANIC_SURFACES.textPrimary
                )}
              >
                {selectedType} · {selectedColor} · {selectedSpeed}x
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="md:col-span-2 space-y-5">
            <div>
              <span className={cx('block text-xs font-medium mb-2', ORGANIC_SURFACES.textSecondary)}>
                Theme color
              </span>
              <div className="flex flex-wrap gap-2">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedColor(c)}
                    className={cx(
                      'text-xs px-3 py-1.5 rounded-full border font-medium transition duration-150 capitalize cursor-pointer',
                      selectedColor === c
                        ? 'bg-primary text-white border-primary shadow-md shadow-primary/30'
                        : 'bg-white/45 dark:bg-white/5 border-white/70 dark:border-white/15 text-stone-700 dark:text-stone-300 hover:bg-white/75 dark:hover:bg-white/10'
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className={cx('text-xs font-medium', ORGANIC_SURFACES.textSecondary)}>
                  Animation speed multiplier
                </span>
                <span className={cx(FONT_MONO, 'text-xs font-medium tabular-nums text-primary-700 dark:text-primary-300')}>
                  {selectedSpeed}x
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                {[0.5, 1, 1.5, 2].map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => setSelectedSpeed(spd)}
                    className={cx(
                      FONT_MONO,
                      'text-xs px-3.5 py-1.5 rounded-full border font-medium tabular-nums transition duration-150 cursor-pointer',
                      selectedSpeed === spd
                        ? 'bg-stone-900 dark:bg-white text-white dark:text-stone-900 border-stone-900 dark:border-white shadow-xs'
                        : 'bg-white/45 dark:bg-white/5 border-white/70 dark:border-white/15 text-stone-600 dark:text-stone-300 hover:bg-white/75 dark:hover:bg-white/10'
                    )}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {/* 03: Sizing Scale */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Component sizing scale
          </h2>
          <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
            5 dimensions from inline status badges to dialog overlays
          </p>
          <div
            className={cx(
              'flex flex-wrap items-end justify-between gap-5 mt-4 p-5 rounded-2xl border backdrop-blur-xl',
              ORGANIC_SURFACES.raised,
              ORGANIC_SURFACES.hairline
            )}
          >
            {SIZES.map(({ size, px }) => (
              <div key={size} className="flex flex-col items-center gap-2">
                <Spinner type="ring" size={size} color="info" />
                <span className={cx('text-xs font-medium uppercase', ORGANIC_SURFACES.textPrimary)}>
                  {size}
                </span>
                <span className={cx(FONT_MONO, 'text-xs tabular-nums', ORGANIC_SURFACES.textMuted)}>
                  {px}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* 04: Contextual Text Labels */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Spinners with text labels
          </h2>
          <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
            Paired clinical feedback rows during asynchronous activity
          </p>
          <div className="flex flex-col gap-3 mt-4">
            <div className={cx('p-3 rounded-xl border flex items-center justify-between', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
              <Spinner type="ring" color="primary" showLabel label="Loading clinical records..." />
              <span className={cx(FONT_MONO, 'text-xs', ORGANIC_SURFACES.textMuted)}>EHR Sync</span>
            </div>
            <div className={cx('p-3 rounded-xl border flex items-center justify-between', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
              <Spinner type="dual-ring" color="emerald" showLabel label="Verifying physician credentials..." />
              <span className={cx(FONT_MONO, 'text-xs', ORGANIC_SURFACES.textMuted)}>Auth Gate</span>
            </div>
            <div className={cx('p-3 rounded-xl border flex items-center justify-between', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
              <Spinner type="dots" color="teal" showLabel label="Calculating lab panel biomarkers..." />
              <span className={cx(FONT_MONO, 'text-xs', ORGANIC_SURFACES.textMuted)}>Telemetry</span>
            </div>
          </div>
        </Card>

        {/* 05: Color Accents */}
        <Card className="md:col-span-2">
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Color accent palette
          </h2>
          <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
            Consistent semantic colors aligned with PulseCare buttons, pills, and alerts
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-3 mt-4">
            {COLORS.map((c) => (
              <div
                key={c}
                className={cx(
                  'flex flex-col items-center gap-2 p-3.5 rounded-2xl border backdrop-blur-xl',
                  ORGANIC_SURFACES.raised,
                  ORGANIC_SURFACES.hairline,
                  ORGANIC_SURFACES.glassRim
                )}
              >
                <Spinner type="ring" color={c} size="md" />
                <span className={cx('text-xs font-medium capitalize', ORGANIC_SURFACES.textSecondary)}>
                  {c}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SpinnerUi;
