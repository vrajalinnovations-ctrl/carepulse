import { useState } from 'react';
import {
  Home,
  CheckCircle2,
  AlertTriangle,
  Info,
  XCircle,
  Bell,
  Sparkles,
  Compass,
  Clock,
  RotateCcw,
  Trash2,
  Send,
  Loader2,
} from 'lucide-react';
import Card from '../../components/ui/card';
import Button from '../../components/ui/buttons';
import Breadcrumb from '../../components/ui/breadcrumbs';
import { useToast, toast } from '../../context/toast-context';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const ToasterUi = () => {
  const { position, setPosition, clearToasts } = useToast();
  const [lastActionStatus, setLastActionStatus] = useState('');

  const triggerTypeToast = (type) => {
    switch (type) {
      case 'success':
        toast.success('Patient #P-10842 vitals verified and logged to EMR.', {
          title: 'Vitals recorded successfully',
        });
        break;
      case 'error':
        toast.error('Critical potassium reading: 7.1 mEq/L in CCU-Bed 02.', {
          title: 'STAT laboratory critical alert',
        });
        break;
      case 'warning':
        toast.warning('ICU capacity is at 94%. Bed allocation constrained.', {
          title: 'Capacity threshold warning',
        });
        break;
      case 'info':
        toast.info('Shift handoff complete for Evening Nursing Team B.', {
          title: 'Clinical shift update',
        });
        break;
      default:
        toast('PulseCare hospital network running on telemetry node #4.', {
          title: 'Hospital telemetry active',
        });
        break;
    }
  };

  const triggerPromiseToast = () => {
    const fakeAsyncOp = new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() > 0.25) {
          resolve('PACS server connected: 18 DICOM scans synchronized.');
        } else {
          reject(new Error('Network timeout reaching PACS gateway.'));
        }
      }, 2200);
    });

    toast.promise(fakeAsyncOp, {
      loading: 'Synchronizing high-resolution CT & MRI imaging...',
      success: (data) => data,
      error: (err) => err.message || 'Synchronization failed.',
    });
  };

  const triggerActionToast = () => {
    toast('Inpatient admission record #ENC-9081 moved to archive.', {
      title: 'Patient record archived',
      action: {
        label: 'Undo archive',
        onClick: () => {
          setLastActionStatus('Archive undone for record #ENC-9081.');
          toast.success('Record #ENC-9081 restored to active inpatient list.', {
            title: 'Action restored',
          });
        },
      },
    });
  };

  const triggerDurationToast = (duration, label) => {
    if (duration === Infinity) {
      toast.warning('Code Blue protocol active in Trauma Bay 1. Requires manual acknowledge.', {
        title: 'Emergency sticky alert',
        duration: Infinity,
      });
    } else {
      toast.info(`This notification will dismiss in ${duration / 1000} seconds.`, {
        title: `${label} notification`,
        duration,
      });
    }
  };

  const positions = [
    { id: 'top-right', label: 'Top right' },
    { id: 'top-center', label: 'Top center' },
    { id: 'top-left', label: 'Top left' },
    { id: 'bottom-right', label: 'Bottom right' },
    { id: 'bottom-center', label: 'Bottom center' },
    { id: 'bottom-left', label: 'Bottom left' },
  ];

  const toastCards = [
    {
      key: 'success',
      title: 'Success toast',
      desc: 'Positive confirmations, completed orders, and verified records.',
      icon: CheckCircle2,
      tone: 'border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/15',
      iconBox: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-600 dark:text-emerald-300',
      labelColor: 'text-emerald-700 dark:text-emerald-300',
      onClick: () => triggerTypeToast('success'),
    },
    {
      key: 'error',
      title: 'Error & critical alert',
      desc: 'System faults, critical lab flags, and rejected requests.',
      icon: XCircle,
      tone: 'border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/15',
      iconBox: 'bg-rose-500/15 border-rose-500/30 text-rose-600 dark:text-rose-300',
      labelColor: 'text-rose-700 dark:text-rose-300',
      onClick: () => triggerTypeToast('error'),
    },
    {
      key: 'warning',
      title: 'Warning toast',
      desc: 'Capacity thresholds, interaction warnings, and expiry checks.',
      icon: AlertTriangle,
      tone: 'border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/15',
      iconBox: 'bg-amber-500/15 border-amber-500/30 text-amber-600 dark:text-amber-300',
      labelColor: 'text-amber-700 dark:text-amber-300',
      onClick: () => triggerTypeToast('warning'),
    },
    {
      key: 'info',
      title: 'Information toast',
      desc: 'Staff handoffs, telemetry notices, and schedule updates.',
      icon: Info,
      tone: 'border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/15',
      iconBox: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-600 dark:text-cyan-300',
      labelColor: 'text-cyan-700 dark:text-cyan-300',
      onClick: () => triggerTypeToast('info'),
    },
    {
      key: 'promise',
      title: 'Async promise toast',
      desc: 'Loading spinner that auto-transitions when PACS sync resolves.',
      icon: Loader2,
      spin: true,
      tone: 'border-primary/30 bg-primary/10 hover:bg-primary/15',
      iconBox: 'bg-primary/15 border-primary/30 text-primary-700 dark:text-primary-300',
      labelColor: 'text-primary-700 dark:text-primary-300',
      onClick: triggerPromiseToast,
    },
    {
      key: 'default',
      title: 'Neutral notification',
      desc: 'General clinical telemetry and background job status updates.',
      icon: Bell,
      tone: 'border-white/70 dark:border-white/15 bg-white/45 dark:bg-white/5 hover:bg-white/70 dark:hover:bg-white/10',
      iconBox: 'bg-white/70 dark:bg-white/10 border-white/80 dark:border-white/15 text-stone-600 dark:text-stone-300',
      labelColor: ORGANIC_SURFACES.textPrimary,
      onClick: () => triggerTypeToast('default'),
    },
  ];

  return (
    <div className="px-4 sm:px-5 lg:px-6 pt-4 sm:pt-5 pb-6 space-y-5">
      {/* Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1
            className={cx(
              FONT_DISPLAY,
              'text-2xl sm:text-3xl font-medium tracking-tight leading-tight',
              ORGANIC_SURFACES.textPrimary
            )}
          >
            Toaster notifications
          </h1>
          <p className={cx('text-sm mt-1', ORGANIC_SURFACES.textMuted)}>
            Frosted glass stackable clinical alerts with pause-on-hover progress and async promises
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'Toaster' },
          ]}
        />
      </div>

      {/* Global Actions Bar */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className={cx('text-xs font-medium', ORGANIC_SURFACES.textSecondary)}>
              Active viewport position:
            </span>
            <span
              className={cx(
                FONT_MONO,
                'px-3 py-1 rounded-full text-xs font-medium bg-primary/15 text-primary-700 dark:text-primary-300 border border-primary/25'
              )}
            >
              {position}
            </span>
          </div>

          <Button
            variant="glass"
            color="danger"
            size="sm"
            rounded="full"
            leftIcon={<Trash2 size={14} strokeWidth={1.5} />}
            onClick={clearToasts}
          >
            Clear all toasts
          </Button>
        </div>
      </Card>

      {/* Section 1: Core Toast Variants */}
      <Card>
        <div className={cx('flex items-center gap-3 pb-4 mb-5 border-b', ORGANIC_SURFACES.hairline)}>
          <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 text-primary-700 dark:text-primary-300 flex items-center justify-center shrink-0">
            <Sparkles size={18} strokeWidth={1.5} />
          </div>
          <div>
            <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
              Toast notification types
            </h2>
            <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
              Frosted glass cards with semantic status icons and smooth SVG countdown timers
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {toastCards.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={item.onClick}
                className={cx(
                  'p-4 rounded-2xl border backdrop-blur-xl transition duration-150 text-start flex items-start gap-3 cursor-pointer group hover:-translate-y-0.5',
                  ORGANIC_SURFACES.glassRim,
                  item.tone
                )}
              >
                <div
                  className={cx(
                    'w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-transform duration-150 group-hover:scale-105',
                    item.iconBox
                  )}
                >
                  <Icon size={16} strokeWidth={1.75} className={item.spin ? 'animate-spin' : ''} />
                </div>
                <div className="min-w-0">
                  <p className={cx('text-xs font-medium', item.labelColor)}>{item.title}</p>
                  <p className={cx('text-xs mt-0.5 leading-relaxed', ORGANIC_SURFACES.textMuted)}>
                    {item.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Section 2: Viewport Placement & Positions */}
      <Card>
        <div className={cx('flex items-center gap-3 pb-4 mb-5 border-b', ORGANIC_SURFACES.hairline)}>
          <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/25 text-cyan-700 dark:text-cyan-300 flex items-center justify-center shrink-0">
            <Compass size={18} strokeWidth={1.5} />
          </div>
          <div>
            <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
              Toaster viewport placement
            </h2>
            <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
              Select screen anchor position with spring-animated stacking
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {positions.map((pos) => {
            const isSelected = position === pos.id;
            return (
              <button
                key={pos.id}
                type="button"
                onClick={() => {
                  setPosition(pos.id);
                  toast.info(`Toaster position switched to ${pos.label}.`, {
                    title: 'Position updated',
                    position: pos.id,
                  });
                }}
                className={cx(
                  'p-3.5 rounded-2xl border backdrop-blur-xl text-center transition duration-150 cursor-pointer flex flex-col items-center justify-center gap-1.5',
                  ORGANIC_SURFACES.glassRim,
                  isSelected
                    ? 'border-primary bg-primary/15 text-primary-700 dark:text-primary-300 shadow-md shadow-primary/15'
                    : 'border-white/70 dark:border-white/15 bg-white/45 dark:bg-white/5 hover:bg-white/70 dark:hover:bg-white/10'
                )}
              >
                <span className={cx('text-xs font-medium', !isSelected && ORGANIC_SURFACES.textPrimary)}>
                  {pos.label}
                </span>
                <span
                  className={cx(
                    'text-xs px-2.5 py-0.5 rounded-full font-medium',
                    isSelected
                      ? 'bg-primary text-white shadow-xs shadow-primary/30'
                      : 'bg-white/70 dark:bg-white/10 text-stone-500 dark:text-stone-400'
                  )}
                >
                  {isSelected ? 'Active' : 'Select'}
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Section 3: Actionable Toasts & Duration Options */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        <Card innerClassName="flex flex-col justify-between h-full">
          <div>
            <div className={cx('flex items-center gap-3 pb-4 mb-4 border-b', ORGANIC_SURFACES.hairline)}>
              <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-500/25 text-violet-700 dark:text-violet-300 flex items-center justify-center shrink-0">
                <RotateCcw size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
                  Actionable & undoable toasts
                </h2>
                <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                  Embed inline undo actions directly inside clinical alerts
                </p>
              </div>
            </div>

            <p className={cx('text-xs leading-relaxed mb-4', ORGANIC_SURFACES.textSecondary)}>
              Action buttons let clinicians immediately revert destructive archive operations, open
              patient charts, or jump to telemetry views without losing context.
            </p>

            {lastActionStatus && (
              <div className="p-3 mb-4 rounded-xl bg-primary/10 border border-primary/25 text-xs font-medium text-primary-700 dark:text-primary-300">
                {lastActionStatus}
              </div>
            )}
          </div>

          <Button
            block
            intent="primary"
            variant="solid"
            rounded="full"
            leftIcon={<Send size={15} strokeWidth={1.5} />}
            onClick={triggerActionToast}
          >
            Archive patient & trigger undo toast
          </Button>
        </Card>

        <Card innerClassName="flex flex-col justify-between h-full">
          <div>
            <div className={cx('flex items-center gap-3 pb-4 mb-4 border-b', ORGANIC_SURFACES.hairline)}>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                <Clock size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
                  Timer & duration presets
                </h2>
                <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                  Custom dismiss timers and persistent emergency sticky alerts
                </p>
              </div>
            </div>

            <p className={cx('text-xs leading-relaxed mb-4', ORGANIC_SURFACES.textSecondary)}>
              Hovering over any toast automatically pauses its countdown timer bar so critical
              clinical readings can be reviewed without rushing.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <Button
              variant="glass"
              color="secondary"
              size="sm"
              rounded="full"
              onClick={() => triggerDurationToast(2000, 'Fast (2s)')}
            >
              2 seconds
            </Button>
            <Button
              variant="glass"
              color="secondary"
              size="sm"
              rounded="full"
              onClick={() => triggerDurationToast(8000, 'Long (8s)')}
            >
              8 seconds
            </Button>
            <Button
              variant="soft"
              color="danger"
              size="sm"
              rounded="full"
              onClick={() => triggerDurationToast(Infinity, 'Sticky')}
            >
              Sticky alert
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ToasterUi;
