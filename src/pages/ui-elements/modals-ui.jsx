import { useState } from 'react';
import {
  Home,
  AlertTriangle,
  CheckCircle2,
  UserCheck,
  PanelRight,
} from 'lucide-react';
import Modal from '../../components/ui/modals';
import Button from '../../components/ui/buttons';
import Input from '../../components/ui/input';
import Card from '../../components/ui/card';
import Breadcrumb from '../../components/ui/breadcrumbs';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const COLORS = ['primary', 'secondary', 'success', 'danger', 'warning', 'purple', 'pink', 'teal', 'indigo'];
const VARIANTS = ['glass', 'solid', 'outline'];
const SIZES = ['sm', 'md', 'lg', 'xl'];

const VARIANT_BUTTON_MAP = {
  glass: { variant: 'glass', color: 'primary' },
  solid: { variant: 'solid', color: 'primary' },
  outline: { variant: 'outline', color: 'purple' },
};

const ModalsUi = () => {
  const [open, setOpen] = useState(false);
  const [modalType, setModalType] = useState('demo');
  const [cfg, setCfg] = useState({
    title: 'Clinical operations dialog',
    description: 'Review details and confirm changes to patient records.',
    color: 'primary',
    variant: 'glass',
    size: 'md',
    position: 'center',
    transition: 'scale',
    mode: 'dialog',
    icon: null,
  });

  const launch = (overrides = {}, type = 'demo') => {
    setModalType(type);
    setCfg((prev) => ({
      ...prev,
      title: 'Clinical operations dialog',
      description: 'Review details and confirm changes to patient records.',
      mode: 'dialog',
      variant: 'glass',
      icon: null,
      ...overrides,
    }));
    setOpen(true);
  };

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
            Modals & drawers
          </h1>
          <p className={cx('text-sm mt-1', ORGANIC_SURFACES.textMuted)}>
            Frosted glass dialog overlays, clinical confirmations, and slide-over panels
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'Modals' },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {/* 01: Modal Archetypes */}
        <Card className="md:col-span-2">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
                Clinical workflow dialogs
              </h2>
              <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                Pre-styled confirmation prompts, interactive forms, and patient slide-over drawers
              </p>
            </div>
            <span
              className={cx(
                FONT_MONO,
                'text-xs font-medium px-2.5 py-1 rounded-full bg-primary/15 text-primary-700 dark:text-primary-300 border border-primary/25 shrink-0'
              )}
            >
              Frosted glass
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              color="danger"
              variant="solid"
              leftIcon={<AlertTriangle size={16} strokeWidth={1.5} />}
              onClick={() =>
                launch(
                  {
                    title: 'Archive clinical record',
                    description: 'This action cannot be undone. Confirm archiving patient EHR record.',
                    color: 'danger',
                    icon: <AlertTriangle size={18} strokeWidth={1.5} />,
                    size: 'sm',
                  },
                  'danger'
                )
              }
            >
              Destructive alert
            </Button>

            <Button
              color="success"
              variant="solid"
              leftIcon={<CheckCircle2 size={16} strokeWidth={1.5} />}
              onClick={() =>
                launch(
                  {
                    title: 'Discharge order confirmed',
                    description: 'Patient discharge instructions and summary are queued for print.',
                    color: 'success',
                    icon: <CheckCircle2 size={18} strokeWidth={1.5} />,
                    size: 'sm',
                  },
                  'success'
                )
              }
            >
              Success confirmation
            </Button>

            <Button
              color="primary"
              variant="solid"
              leftIcon={<UserCheck size={16} strokeWidth={1.5} />}
              onClick={() =>
                launch(
                  {
                    title: 'Assign attending physician',
                    description: 'Select clinical staff to assign to inpatient telemetry monitoring.',
                    color: 'primary',
                    icon: <UserCheck size={18} strokeWidth={1.5} />,
                    size: 'md',
                  },
                  'form'
                )
              }
            >
              Interactive form
            </Button>

            <Button
              color="indigo"
              variant="glass"
              leftIcon={<PanelRight size={16} strokeWidth={1.5} />}
              onClick={() =>
                launch(
                  {
                    title: 'Patient clinical overview',
                    description: 'Vitals, medication schedule, and attending nurse logs.',
                    color: 'indigo',
                    mode: 'drawer-right',
                    size: 'md',
                  },
                  'drawer'
                )
              }
            >
              Slide-over drawer
            </Button>
          </div>
        </Card>

        {/* 02: Visual Variants */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Surface variants
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Frosted glass translucency, crisp opaque blur, and glowing outline borders
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {VARIANTS.map((v) => {
              const { variant, color } = VARIANT_BUTTON_MAP[v];
              return (
                <Button
                  key={v}
                  variant={variant}
                  color={color}
                  onClick={() =>
                    launch({
                      title: `${v.charAt(0).toUpperCase() + v.slice(1)} surface dialog`,
                      description: `Showcase of modal rendered with the ${v} frosted surface treatment.`,
                      variant: v,
                      color,
                    })
                  }
                >
                  {v.charAt(0).toUpperCase() + v.slice(1)}
                </Button>
              );
            })}
          </div>
        </Card>

        {/* 03: Modal Sizes */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Dialog sizing scale
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Responsive max-widths from compact alerts to wide diagnostic panels
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {SIZES.map((s) => (
              <Button
                key={s}
                variant="outline"
                color="cyan"
                onClick={() =>
                  launch({
                    title: `Modal size: ${s.toUpperCase()}`,
                    description: `Dialog width scale '${s}'.`,
                    color: 'cyan',
                    size: s,
                  })
                }
              >
                {s.toUpperCase()}
              </Button>
            ))}
          </div>
        </Card>

        {/* 04: Positions & Transitions */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Positions & entry animations
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Top-aligned slide, centered organic scale, and smooth opacity fade
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              color="primary"
              variant="soft"
              onClick={() =>
                launch({
                  title: 'Centered scale modal',
                  position: 'center',
                  transition: 'scale',
                })
              }
            >
              Center / Scale
            </Button>
            <Button
              color="info"
              variant="soft"
              onClick={() =>
                launch({
                  title: 'Centered fade modal',
                  position: 'center',
                  transition: 'fade',
                  color: 'info',
                })
              }
            >
              Center / Fade
            </Button>
            <Button
              color="warning"
              variant="outline"
              onClick={() =>
                launch({
                  title: 'Top sheet modal',
                  position: 'top',
                  transition: 'slide-up',
                  color: 'warning',
                })
              }
            >
              Top / Slide-up
            </Button>
          </div>
        </Card>

        {/* 05: Color Accents */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Semantic accent borders
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Ambient glow shadows, tinted icon chips, and accent borders
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            {COLORS.map((c) => (
              <Button
                key={`col-${c}`}
                color={c}
                variant="outline"
                size="sm"
                onClick={() =>
                  launch({
                    title: `${c.charAt(0).toUpperCase() + c.slice(1)} palette dialog`,
                    color: c,
                    variant: 'outline',
                  })
                }
              >
                {c}
              </Button>
            ))}
          </div>
        </Card>
      </div>

      {/* Dynamic Modal Viewport */}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={cfg.title}
        description={cfg.description}
        color={cfg.color}
        variant={cfg.variant}
        size={cfg.size}
        position={cfg.position}
        transition={cfg.transition}
        mode={cfg.mode}
        icon={cfg.icon}
        primaryAction={{
          label: modalType === 'danger' ? 'Archive record' : modalType === 'form' ? 'Save assignment' : 'Confirm',
          color: cfg.color,
          onClick: () => setOpen(false),
        }}
        secondaryAction={{
          label: 'Cancel',
          variant: 'glass',
          color: 'secondary',
          onClick: () => setOpen(false),
        }}
      >
        {modalType === 'danger' ? (
          <div className="space-y-2.5">
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-300 text-xs font-medium">
              Warning: Patient Electronic Health Record #EHR-98402 will be moved to archive storage.
            </div>
            <p className={cx('text-xs', ORGANIC_SURFACES.textMuted)}>
              Linked blood panel logs, appointment history, and telemetry archives remain auditable in compliance records.
            </p>
          </div>
        ) : modalType === 'success' ? (
          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs">
              Discharge clearance ID: <strong className={FONT_MONO}>DCH-7891-B</strong> verified by attending physician.
            </div>
            <p className={cx('text-xs', ORGANIC_SURFACES.textMuted)}>
              Prescription formulary instructions and follow-up booking cards are synced with the patient portal.
            </p>
          </div>
        ) : modalType === 'form' ? (
          <div className="space-y-4">
            <Input
              label="Staff physician name"
              id="modal-physician"
              defaultValue="Dr. Sarah Jenkins, MD"
            />
            <Input
              type="select"
              label="Department specialty"
              id="modal-specialty"
              options={[
                { label: 'Cardiology & Telemetry', value: 'cardiology' },
                { label: 'Neurology & Intensive Care', value: 'neurology' },
                { label: 'Trauma Surgery Wing', value: 'trauma' },
              ]}
            />
          </div>
        ) : modalType === 'drawer' ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/25">
              <div className={cx(FONT_MONO, 'text-xs font-medium text-indigo-700 dark:text-indigo-300')}>
                Room 402 · Bed B
              </div>
              <div className={cx(FONT_DISPLAY, 'text-base font-medium mt-1', ORGANIC_SURFACES.textPrimary)}>
                Robert Sterling (Age 54)
              </div>
              <div className={cx('text-xs mt-1', ORGANIC_SURFACES.textMuted)}>
                Diagnosis: Acute Coronary Syndrome
              </div>
            </div>
            <div className="space-y-2">
              <div className={cx('text-xs font-medium', ORGANIC_SURFACES.textSecondary)}>Latest vitals</div>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                {[
                  ['Blood pressure', '124/82 mmHg'],
                  ['Heart rate', '72 bpm'],
                  ['SpO2 saturation', '98% Normal'],
                  ['Temperature', '98.6°F'],
                ].map(([label, val]) => (
                  <div
                    key={label}
                    className={cx(
                      'p-3 rounded-xl border',
                      ORGANIC_SURFACES.raised,
                      ORGANIC_SURFACES.hairline
                    )}
                  >
                    <span className={cx('block text-xs', ORGANIC_SURFACES.textMuted)}>{label}</span>
                    <span className={cx(FONT_MONO, 'block font-medium mt-0.5 tabular-nums', ORGANIC_SURFACES.textPrimary)}>
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <p className={ORGANIC_SURFACES.textSecondary}>
            This interactive dialog demonstrates PulseCare&apos;s frosted glass overlays, semantic color borders, sizing scales, and slide-over drawer modes.
          </p>
        )}
      </Modal>
    </div>
  );
};

export default ModalsUi;
