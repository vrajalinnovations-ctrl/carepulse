import React, { useState, useCallback } from 'react';
import { Home, RotateCcw } from 'lucide-react';
import Alerts from '../../components/ui/alerts';
import Button from '../../components/ui/buttons';
import Card from '../../components/ui/card';
import Breadcrumb from '../../components/ui/breadcrumbs';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const COLORS = [
  'primary',
  'success',
  'danger',
  'warning',
  'info',
  'purple',
  'pink',
  'teal',
  'indigo',
];

const EXTRA_TEXT =
  'Telemetry threshold breach detected in ICU Bay 04. Attending clinical team has been notified for immediate bedside review.';

const SECTIONS = [
  {
    id: 'primary',
    step: '01',
    title: 'Primary Alert Variants',
    variant: 'solid',
    colors: ['primary', 'primary', 'primary', 'primary'],
    variants: ['solid', 'soft', 'outline', 'glass'],
    gridCols: 'grid-cols-1 md:grid-cols-2',
    withIcon: true,
    extraContent: false,
  },
  {
    id: 'solid',
    step: '02',
    title: 'Solid Gradient Alerts',
    variant: 'solid',
    colors: COLORS,
    gridCols: 'grid-cols-1 md:grid-cols-3',
    withIcon: true,
    extraContent: false,
  },
  {
    id: 'soft',
    step: '03',
    title: 'Soft Frosted Alerts',
    variant: 'soft',
    colors: COLORS,
    gridCols: 'grid-cols-1 md:grid-cols-3',
    withIcon: true,
    extraContent: false,
  },
  {
    id: 'outline',
    step: '04',
    title: 'Outline Frosted Alerts',
    variant: 'outline',
    colors: COLORS,
    gridCols: 'grid-cols-1 md:grid-cols-3',
    withIcon: true,
    extraContent: false,
  },
  {
    id: 'glass',
    step: '05',
    title: 'Frosted Glass Alerts',
    variant: 'glass',
    colors: COLORS,
    gridCols: 'grid-cols-1 md:grid-cols-3',
    withIcon: true,
    extraContent: false,
  },
  {
    id: 'softContent',
    step: '06',
    title: 'Detailed Clinical Notices',
    variant: 'soft',
    colors: ['primary', 'success', 'danger', 'warning', 'info', 'teal'],
    gridCols: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    withIcon: true,
    extraContent: true,
  },
];

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const AlertSection = React.memo(({ section, dismissedAlerts, onDismiss }) => {
  const visibleItems = section.colors
    .map((color, idx) => ({ color, idx, alertId: `${section.id}-${color}-${idx}` }))
    .filter(({ alertId }) => !dismissedAlerts.has(alertId));

  if (visibleItems.length === 0) return null;

  return (
    <Card innerClassName="space-y-4">
      <div>
        <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
          {section.step} · {section.variants ? 'Overview' : capitalize(section.variant)}
        </p>
        <h2 className={cx('text-base font-medium mt-0.5', ORGANIC_SURFACES.textPrimary)}>
          {section.title}
        </h2>
      </div>
      <div className={cx('grid gap-4', section.gridCols)}>
        {visibleItems.map(({ color, idx, alertId }) => {
          const variant = section.variants ? section.variants[idx] : section.variant;
          const label = `${capitalize(color)} · ${capitalize(variant)}`;

          return (
            <Alerts
              key={alertId}
              variant={variant}
              color={color}
              title={label}
              onClose={() => onDismiss(alertId)}
              withIcon={section.withIcon}
            >
              {`Status notification rendered in ${color} ${variant} surface.`}
              {section.extraContent && <p className="mt-1.5 opacity-85">{EXTRA_TEXT}</p>}
            </Alerts>
          );
        })}
      </div>
    </Card>
  );
});

AlertSection.displayName = 'AlertSection';

const AlertsUi = () => {
  const [dismissedAlerts, setDismissedAlerts] = useState(new Set());

  const handleDismiss = useCallback((alertId) => {
    setDismissedAlerts((prev) => new Set([...prev, alertId]));
  }, []);

  const handleReset = useCallback(() => {
    setDismissedAlerts(new Set());
  }, []);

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
            Alert components
          </h1>
          <p className={cx('text-sm mt-1', ORGANIC_SURFACES.textMuted)}>
            Frosted clinical banners, severity callouts, and dismissible status notices
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {dismissedAlerts.size > 0 && (
            <Button
              size="sm"
              variant="glass"
              color="primary"
              rounded="full"
              leftIcon={<RotateCcw size={14} strokeWidth={1.5} />}
              onClick={handleReset}
            >
              Restore {dismissedAlerts.size} dismissed
            </Button>
          )}
          <Breadcrumb
            items={[
              { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
              { label: 'Components' },
              { label: 'Alerts' },
            ]}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {SECTIONS.map((section) => (
          <AlertSection
            key={section.id}
            section={section}
            dismissedAlerts={dismissedAlerts}
            onDismiss={handleDismiss}
          />
        ))}
      </div>
    </div>
  );
};

export default AlertsUi;
