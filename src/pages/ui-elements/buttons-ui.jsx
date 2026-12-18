import {
  Shield,
  Lock,
  AlertTriangle,
  Activity,
  Terminal,
  Server,
  CheckCircle2,
  XCircle,
  Cpu,
  ArrowRight,
  Download,
  Settings,
  Trash2,
  Home,
  Eye,
  Radio,
  X,
} from 'lucide-react';
import { Button } from '../../components/ui/buttons';
import Card from '../../components/ui/card';
import Breadcrumb from '../../components/ui/breadcrumbs';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const ButtonUi = () => {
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
            Button components
          </h1>
          <p className={cx('text-sm mt-1', ORGANIC_SURFACES.textMuted)}>
            Luminous glowing bevels, specular hover sheens, and frosted glass controls
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'Buttons' },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
        {/* Glowing Dimensional Solid Controls */}
        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
                Glowing solid actions
              </h2>
              <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                Specular glass bevels, ambient color halos, and hover light sweep
              </p>
            </div>
            <span
              className={cx(
                FONT_MONO,
                'text-xs font-medium px-2.5 py-1 rounded-full bg-primary/15 text-primary-700 dark:text-primary-300 border border-primary/25 shrink-0'
              )}
            >
              PulseCare UI
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button intent="primary" leftIcon={<Shield size={16} strokeWidth={1.5} />}>
              Triage check
            </Button>
            <Button intent="success" leftIcon={<CheckCircle2 size={16} strokeWidth={1.5} />}>
              Admit patient
            </Button>
            <Button intent="danger" leftIcon={<XCircle size={16} strokeWidth={1.5} />}>
              Code blue
            </Button>
            <Button intent="warning" leftIcon={<AlertTriangle size={16} strokeWidth={1.5} />}>
              Isolation
            </Button>
            <Button intent="cyan" leftIcon={<Activity size={16} strokeWidth={1.5} />}>
              Live vitals
            </Button>
            <Button intent="purple" leftIcon={<Cpu size={16} strokeWidth={1.5} />}>
              Telemetry sync
            </Button>
            <Button intent="pink" leftIcon={<Lock size={16} strokeWidth={1.5} />}>
              HIPAA lock
            </Button>
            <Button intent="teal" leftIcon={<Server size={16} strokeWidth={1.5} />}>
              FHIR bridge
            </Button>
            <Button intent="indigo" leftIcon={<Terminal size={16} strokeWidth={1.5} />}>
              Lab panel
            </Button>
            <Button intent="neutral" leftIcon={<Download size={16} strokeWidth={1.5} />}>
              Export chart
            </Button>
          </div>
        </Card>

        {/* Button Sizes */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Scale & density
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Consistent height rhythm from compact toolbars to hero CTAs
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button intent="primary" size="xs" leftIcon={<Shield size={14} strokeWidth={1.5} />}>
              Mini
            </Button>
            <Button intent="primary" size="sm" leftIcon={<Shield size={14} strokeWidth={1.5} />}>
              Small
            </Button>
            <Button intent="primary" size="md" leftIcon={<Shield size={16} strokeWidth={1.5} />}>
              Medium
            </Button>
            <Button intent="primary" size="lg" leftIcon={<Shield size={16} strokeWidth={1.5} />}>
              Large
            </Button>
          </div>
        </Card>

        {/* Glowing Pills & Luminous Gradients */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Glowing pills & gradients
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Full-radius luminous capsules with intensified hover halos
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button intent="primary" variant="gradient" rounded="full">Check in</Button>
            <Button intent="success" variant="gradient" rounded="full">Cleared</Button>
            <Button intent="danger" variant="gradient" rounded="full">STAT alert</Button>
            <Button intent="warning" variant="gradient" rounded="full">Hold bed</Button>
            <Button intent="purple" rounded="full">Neuro care</Button>
            <Button intent="pink" rounded="full">Vault sign</Button>
            <Button intent="teal" rounded="full">ICU stream</Button>
            <Button intent="indigo" rounded="full">EHR sync</Button>
            <Button intent="cyan" rounded="full">Radiology</Button>
            <Button intent="neutral" rounded="full">Shift log</Button>
          </div>
        </Card>

        {/* Frosted Glass Buttons */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Frosted glass glow
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Translucent backdrop-blurred glass with ambient colored glow
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button intent="primary" variant="glass">Check in</Button>
            <Button intent="neutral" variant="glass">Shift log</Button>
            <Button intent="success" variant="glass">Cleared</Button>
            <Button intent="danger" variant="glass">STAT alert</Button>
            <Button intent="warning" variant="glass">Hold bed</Button>
            <Button intent="purple" variant="glass">Neuro care</Button>
            <Button intent="pink" variant="glass">Vault sign</Button>
            <Button intent="teal" variant="glass">ICU stream</Button>
            <Button intent="indigo" variant="glass">EHR sync</Button>
            <Button intent="cyan" variant="glass">Radiology</Button>
          </div>
        </Card>

        {/* Outline Buttons */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Frosted outline buttons
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Secondary hairline borders with tinted hover washes
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button intent="primary" variant="outline">View chart</Button>
            <Button intent="success" variant="outline">Verify Rx</Button>
            <Button intent="danger" variant="outline">Cancel order</Button>
            <Button intent="warning" variant="outline">Sanitize bed</Button>
            <Button intent="purple" variant="outline">Pathology</Button>
            <Button intent="pink" variant="outline">Consent form</Button>
            <Button intent="teal" variant="outline">Ward census</Button>
            <Button intent="indigo" variant="outline">HL7 query</Button>
            <Button intent="cyan" variant="outline">SpO2 history</Button>
          </div>
        </Card>

        {/* Soft Tinted Glass Buttons */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Soft tinted glass
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Tonal translucent fills for calm status-aware controls
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button intent="primary" variant="soft">Auto triage</Button>
            <Button intent="success" variant="soft">Discharged</Button>
            <Button intent="danger" variant="soft">Critical SpO2</Button>
            <Button intent="warning" variant="soft">Low stock</Button>
            <Button intent="purple" variant="soft">Neuro panel</Button>
            <Button intent="pink" variant="soft">HIPAA audit</Button>
            <Button intent="teal" variant="soft">Bed ready</Button>
            <Button intent="indigo" variant="soft">Lab queue</Button>
            <Button intent="cyan" variant="soft">ECG monitor</Button>
          </div>
        </Card>

        {/* Ghost & Radius Options */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Ghost & shape variants
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Minimal hover triggers plus soft rounded-xl corner options
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button intent="primary" variant="ghost">Overview</Button>
            <Button intent="success" variant="ghost">Stable</Button>
            <Button intent="danger" variant="ghost">Urgent</Button>
            <Button intent="warning" variant="ghost">Pending</Button>
            <Button intent="neutral" variant="ghost">Consult</Button>
            <Button intent="primary" variant="soft" rounded="lg">Rounded lg</Button>
            <Button intent="neutral" variant="glass" rounded="xl">Rounded xl</Button>
          </div>
        </Card>

        {/* Buttons With Icons */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Buttons with icons
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Leading and trailing 16px vector icons aligned to clinical text
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button intent="primary" leftIcon={<Shield size={16} strokeWidth={1.5} />}>
              Safety
            </Button>
            <Button intent="danger" variant="soft" leftIcon={<Trash2 size={16} strokeWidth={1.5} />}>
              Archive note
            </Button>
            <Button intent="warning" variant="soft" leftIcon={<AlertTriangle size={16} strokeWidth={1.5} />}>
              Caution
            </Button>
            <Button intent="neutral" variant="glass" leftIcon={<Settings size={16} strokeWidth={1.5} />}>
              Facility
            </Button>
            <Button intent="teal" variant="outline" leftIcon={<Activity size={16} strokeWidth={1.5} />}>
              Telemetry
            </Button>
            <Button intent="primary" variant="glass" rightIcon={<ArrowRight size={16} strokeWidth={1.5} />}>
              Inspect queue
            </Button>
            <Button intent="cyan" variant="soft" leftIcon={<Eye size={16} strokeWidth={1.5} />}>
              Review
            </Button>
          </div>
        </Card>

        {/* Loading Clinical Actions */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Loading states
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Accessible busy indicators with disabled pointer protection
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button loading intent="primary">Syncing EHR</Button>
            <Button loading intent="danger" variant="outline">Paging team</Button>
            <Button loading intent="neutral" variant="glass">Loading</Button>
            <Button loading intent="purple" variant="solid">Analyzing</Button>
            <Button loading intent="teal" variant="soft">Connecting</Button>
          </div>
        </Card>

        {/* Clinical Icon Buttons */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Icon & dismiss controls
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Compact circular icon buttons for navbar docks and modal headers
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button iconOnly intent="primary" aria-label="Safety lock">
              <Shield size={16} strokeWidth={1.5} />
            </Button>
            <Button iconOnly intent="neutral" variant="glass" aria-label="Telemetry terminal">
              <Terminal size={16} strokeWidth={1.5} />
            </Button>
            <Button iconOnly intent="success" variant="soft" aria-label="Confirm status">
              <CheckCircle2 size={16} strokeWidth={1.5} />
            </Button>
            <Button iconOnly intent="danger" variant="soft" aria-label="Critical alert">
              <XCircle size={16} strokeWidth={1.5} />
            </Button>
            <Button iconOnly intent="warning" variant="outline" aria-label="Warning notice">
              <AlertTriangle size={16} strokeWidth={1.5} />
            </Button>
            <Button iconOnly intent="indigo" variant="glass" aria-label="Broadcast monitor">
              <Radio size={16} strokeWidth={1.5} />
            </Button>
            <Button iconOnly intent="cyan" variant="soft" aria-label="Vitals stream">
              <Activity size={16} strokeWidth={1.5} />
            </Button>
            <Button iconOnly intent="neutral" variant="iconGhost" aria-label="Close panel">
              <X size={16} strokeWidth={1.5} />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ButtonUi;
