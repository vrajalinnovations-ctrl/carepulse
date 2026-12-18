import { useState, useMemo } from 'react';
import {
  Home,
  Save,
  Shield,
  Activity,
  Server,
  Clock,
  Lock,
  Building2,
  RotateCcw,
  RefreshCw,
  CheckCircle2,
  PhoneCall,
} from 'lucide-react';
import Card from '../components/ui/card';
import Badges from '../components/ui/badges';
import Breadcrumb from '../components/ui/breadcrumbs';
import Modal from '../components/ui/modals';
import Button from '../components/ui/buttons';
import Input from '../components/ui/input';
import { toast } from '../context/toast-context';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../lib/ui-helpers';

const MOCK_AUDIT_LOGS = [
  {
    id: 'LOG-8941',
    user: 'Dr. Sarah Mitchell',
    event: 'Emergency Resus Bay 01 EHR record access',
    time: '4 mins ago',
    status: 'Authorized',
    color: 'success',
  },
  {
    id: 'LOG-8940',
    user: 'Pharmacist Lin Chen',
    event: 'Schedule II narcotic vault dual-biometric unlock',
    time: '18 mins ago',
    status: 'Dual signed',
    color: 'primary',
  },
  {
    id: 'LOG-8939',
    user: 'Epic Systems Bridge',
    event: 'FHIR R4 diagnostic patient encounter sync',
    time: '35 mins ago',
    status: 'Synced',
    color: 'info',
  },
  {
    id: 'LOG-8938',
    user: 'Nurse Arthur Pendelton',
    event: 'STAT Code Blue audio broadcast acknowledged',
    time: '1 hr ago',
    status: 'Broadcast',
    color: 'danger',
  },
  {
    id: 'LOG-8937',
    user: 'System Telemetry Daemon',
    event: 'Automated 256-bit encrypted snapshot archived',
    time: '2 hrs ago',
    status: 'Encrypted',
    color: 'success',
  },
];

const SETTINGS_STORAGE_KEY = 'pulsecare_facility_settings';

const DEFAULT_SETTINGS = {
  autoCodeBlue: true,
  massCasualtyStandby: true,
  helipadBeacon: true,
  biometricVault: true,
  auditLogging: true,
  enforceMfa: true,
  overtimeAlerts: true,
  icuRatioLock: true,
  facilityName: 'PulseCare Metropolitan Hospital Center',
  npiNumber: '1942084920',
  traumaLevel: 'Level 1 Trauma Center',
  defaultTimezone: 'America/New_York (EST)',
  campusAddress: '742 Healthcare Boulevard, Metro District, NY 10021',
  emergencyPhone: '+1 (555) 911-0000',
  fhirEndpoint: 'https://fhir.pulsecare.health/v4/R4',
  pacsHost: 'pacs-dicom.hospital.internal:104',
  limsAdapter: 'HL7 MLLP v2.5.1 Adapter',
  hl7PollingInterval: '30',
  sessionTimeout: '180',
};

const loadSavedSettings = () => {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
};

const SECTIONS = [
  {
    id: 'general',
    label: 'Facility profile',
    desc: 'Campus identity, accreditation & emergency lines',
    icon: Building2,
  },
  {
    id: 'fhir',
    label: 'HL7 & FHIR',
    desc: 'EHR endpoints, PACS DICOM & external bridges',
    icon: Server,
  },
  {
    id: 'shifts',
    label: 'Shifts & staffing',
    desc: 'Clinical rotations, acuity ratios & fatigue alerts',
    icon: Clock,
  },
  {
    id: 'security',
    label: 'Security & HIPAA',
    desc: 'Vault biometrics, RBAC tiers & session lockout',
    icon: Lock,
  },
];

const SHIFT_ROTATIONS = [
  {
    name: 'Day shift (Alpha)',
    hours: '07:00 – 15:30',
    coverage: '42 clinicians assigned',
    notes: 'Outpatient clinics, elective surgery suites, and morning ward rounds.',
    badgeColor: 'primary',
  },
  {
    name: 'Evening shift (Bravo)',
    hours: '15:00 – 23:30',
    coverage: '36 clinicians assigned',
    notes: 'Post-operative recovery bays, ED triage surges, and evening MAR rounds.',
    badgeColor: 'info',
  },
  {
    name: 'Night shift (Charlie)',
    hours: '23:00 – 07:30',
    coverage: '24 clinicians assigned',
    notes: 'Critical care overnight watch, urgent admissions, and trauma resuscitation.',
    badgeColor: 'warning',
  },
];

const RBAC_TIERS = [
  {
    role: 'Attending physicians',
    scope: 'Diagnostic sign-off, Rx ordering & surgical privileges',
    members: '38 active',
    badge: 'Tier 1 Admin',
    color: 'primary',
  },
  {
    role: 'Clinical nurses & RNs',
    scope: 'Bedside vitals, telemetry monitoring & MAR entries',
    members: '142 active',
    badge: 'Tier 2 Clinical',
    color: 'info',
  },
  {
    role: 'Pharmacy specialists',
    scope: 'Formulary verification & Schedule II vault custody',
    members: '19 active',
    badge: 'Tier 2 Vault',
    color: 'warning',
  },
];

const INTEROP_BRIDGES = [
  {
    name: 'Epic Systems EHR bridge',
    protocol: 'FHIR R4 · Bidirectional sync',
    latency: '140ms avg',
    status: 'Connected',
    color: 'success',
  },
  {
    name: 'Cerner Millennium telemetry feed',
    protocol: 'HL7 MLLP · Bedside waveform stream',
    latency: '38ms avg',
    status: 'Connected',
    color: 'success',
  },
  {
    name: 'National Health Information Exchange',
    protocol: 'IHE XDS.b · Immunization & allergy query',
    latency: 'Polling (30s)',
    status: 'Active',
    color: 'info',
  },
];

const SettingToggleRow = ({ title, description, checked, onChange, ariaLabel }) => (
  <div
    className={cx(
      'flex items-center justify-between gap-4 p-3.5 rounded-2xl border backdrop-blur-md',
      ORGANIC_SURFACES.raised,
      ORGANIC_SURFACES.hairline
    )}
  >
    <div className="min-w-0">
      <span className={cx('text-xs sm:text-sm font-medium block', ORGANIC_SURFACES.textPrimary)}>
        {title}
      </span>
      <span className={cx('text-xs block mt-0.5 leading-relaxed', ORGANIC_SURFACES.textMuted)}>
        {description}
      </span>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel || title}
      onClick={() => onChange(!checked)}
      className={cx(
        'w-11 h-6 rounded-full p-0.5 transition-colors duration-200 relative cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
        checked ? 'bg-primary shadow-sm shadow-primary/30' : 'bg-stone-300 dark:bg-white/15'
      )}
    >
      <span
        className={cx(
          'block w-5 h-5 rounded-full bg-white shadow-xs transition-transform duration-200',
          checked ? 'ltr:translate-x-5 rtl:-translate-x-5' : 'translate-x-0'
        )}
      />
    </button>
  </div>
);

const SettingsPage = () => {
  const [savedSnapshot, setSavedSnapshot] = useState(loadSavedSettings);
  const [form, setForm] = useState(savedSnapshot);
  const [activeTab, setActiveTab] = useState('general');
  const [showAuditModal, setShowAuditModal] = useState(false);
  const [testingFhir, setTestingFhir] = useState(false);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const hasChanges = useMemo(
    () => JSON.stringify(form) !== JSON.stringify(savedSnapshot),
    [form, savedSnapshot]
  );

  const handleSaveSettings = () => {
    if (!form.facilityName.trim() || !form.npiNumber.trim() || !form.fhirEndpoint.trim()) {
      toast.error('Facility name, NPI number, and FHIR endpoint cannot be empty.');
      return;
    }

    const normalized = {
      ...form,
      facilityName: form.facilityName.trim(),
      npiNumber: form.npiNumber.trim(),
      campusAddress: form.campusAddress.trim(),
      emergencyPhone: form.emergencyPhone.trim(),
      fhirEndpoint: form.fhirEndpoint.trim(),
      pacsHost: form.pacsHost.trim(),
      limsAdapter: form.limsAdapter.trim(),
    };

    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // Ignore storage quota restrictions
    }

    setForm(normalized);
    setSavedSnapshot(normalized);
    toast.success('Hospital facility parameters and security policies saved.', {
      title: 'Configuration saved',
    });
  };

  const handleResetDefaults = () => {
    setForm(DEFAULT_SETTINGS);
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(DEFAULT_SETTINGS));
    } catch {
      // Ignore storage quota restrictions
    }
    setSavedSnapshot(DEFAULT_SETTINGS);
    toast.info('Facility configuration restored to factory clinical defaults.', {
      title: 'Settings reset',
    });
  };

  const handleTestFhir = () => {
    setTestingFhir(true);
    const probe = new Promise((resolve) => {
      setTimeout(() => resolve(`FHIR R4 endpoint ${form.fhirEndpoint} responded in 118ms (HTTP 200).`), 1100);
    });
    toast
      .promise(probe, {
        loading: 'Verifying TLS handshake & FHIR capability statement...',
        success: (msg) => msg,
        error: 'Unable to reach FHIR endpoint.',
      })
      .finally(() => setTestingFhir(false));
  };

  const overviewStats = [
    {
      label: 'Campus designation',
      value: form.traumaLevel.replace(' Center', ''),
      meta: 'Verified accreditation',
      icon: Shield,
      box: 'bg-primary/15 border-primary/25 text-primary-700 dark:text-primary-300',
    },
    {
      label: 'FHIR gateway',
      value: 'HL7 R4 online',
      meta: `${form.hl7PollingInterval}s polling interval`,
      icon: Server,
      box: 'bg-cyan-500/15 border-cyan-500/25 text-cyan-700 dark:text-cyan-300',
    },
    {
      label: 'Active rotations',
      value: '3 daily shifts',
      meta: form.icuRatioLock ? '1:2 ICU ratio enforced' : 'Flexible staffing',
      icon: Clock,
      box: 'bg-emerald-500/15 border-emerald-500/25 text-emerald-700 dark:text-emerald-300',
    },
    {
      label: 'HIPAA security',
      value: form.auditLogging ? '100% audited' : 'Audit paused',
      meta: `${form.sessionTimeout}s auto-lockout`,
      icon: Lock,
      box: 'bg-violet-500/15 border-violet-500/25 text-violet-700 dark:text-violet-300',
    },
  ];

  return (
    <div className="px-4 sm:px-5 lg:px-6 pt-4 sm:pt-5 pb-6 space-y-5 max-w-full">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1
            className={cx(
              FONT_DISPLAY,
              'text-2xl sm:text-3xl font-medium tracking-tight leading-tight',
              ORGANIC_SURFACES.textPrimary
            )}
          >
            Facility &amp; network settings
          </h1>
          <p className={cx('mt-1 text-sm', ORGANIC_SURFACES.textMuted)}>
            Manage hospital identity, HL7/FHIR endpoints, clinical shift ratios, and HIPAA access policies
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            variant="glass"
            color="secondary"
            size="sm"
            rounded="full"
            leftIcon={<RotateCcw size={14} strokeWidth={1.5} />}
            onClick={handleResetDefaults}
          >
            Reset defaults
          </Button>
          <Button
            variant="glass"
            color="secondary"
            size="sm"
            rounded="full"
            leftIcon={<Activity size={14} strokeWidth={1.5} />}
            onClick={() => setShowAuditModal(true)}
          >
            Audit trail
          </Button>
          <Button
            variant="solid"
            intent="primary"
            size="sm"
            rounded="full"
            leftIcon={<Save size={14} strokeWidth={1.5} />}
            onClick={handleSaveSettings}
          >
            {hasChanges ? 'Save changes' : 'Save settings'}
          </Button>
        </div>
      </div>

      <Breadcrumb
        items={[
          { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
          { label: 'Hospital operations' },
          { label: 'Facility settings' },
        ]}
      />

      {/* System Status Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {overviewStats.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} padding="p-4" innerClassName="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className={cx('text-xs font-medium block truncate', ORGANIC_SURFACES.textMuted)}>
                  {item.label}
                </span>
                <div className={cx('text-lg font-medium tracking-tight mt-0.5 truncate', ORGANIC_SURFACES.textPrimary)}>
                  {item.value}
                </div>
                <span className={cx('text-xs block truncate mt-0.5', ORGANIC_SURFACES.textSecondary)}>
                  {item.meta}
                </span>
              </div>
              <div className={cx('w-10 h-10 rounded-xl border flex items-center justify-center shrink-0', item.box)}>
                <Icon size={18} strokeWidth={1.5} />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Frosted Tab Bar + Live Sync Status (zero dead column whitespace) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Settings sections"
          className={cx(
            'inline-flex items-center gap-1 p-1 rounded-full border backdrop-blur-xl overflow-x-auto max-w-full scrollbar-none',
            ORGANIC_SURFACES.raised,
            ORGANIC_SURFACES.hairlineStrong,
            ORGANIC_SURFACES.glassRim
          )}
        >
          {SECTIONS.map((sec) => {
            const Icon = sec.icon;
            const active = activeTab === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(sec.id)}
                className={cx(
                  'inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition duration-150 cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
                  active
                    ? 'bg-primary text-white shadow-md shadow-primary/30'
                    : 'text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/10'
                )}
              >
                <Icon size={15} strokeWidth={1.5} className="shrink-0" />
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>

        <div
          className={cx(
            'inline-flex items-center gap-2 px-3.5 py-2 rounded-full border backdrop-blur-xl text-xs w-fit shrink-0',
            hasChanges
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300'
              : 'bg-primary/10 border-primary/25 text-primary-700 dark:text-primary-300'
          )}
        >
          <CheckCircle2 size={14} strokeWidth={1.75} className="shrink-0" />
          <span className="font-medium">
            {hasChanges ? 'Unsaved edits ready' : 'Synced to facility storage'}
          </span>
        </div>
      </div>

      {/* Tab Panels: Balanced Equal-Height 2-Column Grids */}
      {activeTab === 'general' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          <Card className="h-full" innerClassName="flex flex-col justify-between h-full gap-4">
            <div>
              <div className={cx('pb-4 mb-4 border-b flex items-center justify-between gap-3', ORGANIC_SURFACES.hairline)}>
                <div>
                  <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
                    Hospital campus identity
                  </h2>
                  <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                    Official legal registration, NPI compliance identifiers, and command contacts
                  </p>
                </div>
                <Badges color="primary" variant="soft" size="sm" rounded="pill">
                  Verified NPI
                </Badges>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Input
                    label="Official facility name"
                    required
                    value={form.facilityName}
                    onChange={(e) => updateField('facilityName', e.target.value)}
                  />
                </div>
                <Input
                  label="National Provider Identifier (NPI)"
                  required
                  value={form.npiNumber}
                  onChange={(e) => updateField('npiNumber', e.target.value)}
                  inputClassName={FONT_MONO}
                />
                <Input
                  type="select"
                  label="Trauma accreditation level"
                  value={form.traumaLevel}
                  onChange={(e) => updateField('traumaLevel', e.target.value)}
                  options={[
                    'Level 1 Trauma Center',
                    'Level 2 Trauma Center',
                    'Level 3 Community Hospital',
                    'Specialty Cardiac Institute',
                  ]}
                />
                <Input
                  label="Emergency command direct line"
                  leadingIcon={<PhoneCall size={15} strokeWidth={1.5} />}
                  value={form.emergencyPhone}
                  onChange={(e) => updateField('emergencyPhone', e.target.value)}
                  inputClassName={FONT_MONO}
                />
                <Input
                  type="select"
                  label="Clinical timezone"
                  value={form.defaultTimezone}
                  onChange={(e) => updateField('defaultTimezone', e.target.value)}
                  options={[
                    'America/New_York (EST)',
                    'America/Chicago (CST)',
                    'America/Los_Angeles (PST)',
                    'UTC (Standard Clinical Time)',
                  ]}
                />
                <div className="sm:col-span-2">
                  <Input
                    label="Campus physical address"
                    value={form.campusAddress}
                    onChange={(e) => updateField('campusAddress', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </Card>

          <Card className="h-full" innerClassName="flex flex-col justify-between h-full gap-4">
            <div>
              <div className={cx('pb-4 mb-4 border-b', ORGANIC_SURFACES.hairline)}>
                <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
                  Emergency operations triggers
                </h2>
                <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                  Hospital-wide automated response routing during trauma or Code Blue activations
                </p>
              </div>

              <div className="space-y-3">
                <SettingToggleRow
                  title="Automated Code Blue audio override"
                  description="Broadcast critical resuscitation alerts across hospital PA and pager zones immediately."
                  checked={form.autoCodeBlue}
                  onChange={(val) => updateField('autoCodeBlue', val)}
                />
                <SettingToggleRow
                  title="Mass casualty triage overflow"
                  description="Convert ambulatory recovery suites into acute trauma overflow bays on surge declaration."
                  checked={form.massCasualtyStandby}
                  onChange={(val) => updateField('massCasualtyStandby', val)}
                />
                <SettingToggleRow
                  title="Air ambulance helipad GPS beacon"
                  description="Coordinate automated approach telemetry beacons and ER trauma team pre-alerts."
                  checked={form.helipadBeacon}
                  onChange={(val) => updateField('helipadBeacon', val)}
                />
              </div>
            </div>

            <div
              className={cx(
                'p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-xs',
                'bg-primary/10 border-primary/25'
              )}
            >
              <span className={ORGANIC_SURFACES.textSecondary}>
                Command escalation SLA: <strong className={ORGANIC_SURFACES.textPrimary}>Under 15 seconds</strong>
              </span>
              <Badges color="success" variant="soft" size="sm" rounded="pill">
                FAA &amp; Joint Commission Ready
              </Badges>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'fhir' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          <Card className="h-full" innerClassName="flex flex-col justify-between h-full gap-4">
            <div>
              <div className={cx('pb-4 mb-4 border-b flex flex-wrap items-center justify-between gap-3', ORGANIC_SURFACES.hairline)}>
                <div>
                  <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
                    FHIR &amp; DICOM endpoints
                  </h2>
                  <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                    Configure REST FHIR R4 endpoints, PACS imaging hosts, and lab adapters
                  </p>
                </div>
                <Button
                  variant="glass"
                  color="info"
                  size="sm"
                  rounded="full"
                  loading={testingFhir}
                  leftIcon={<RefreshCw size={14} strokeWidth={1.5} />}
                  onClick={handleTestFhir}
                >
                  Test endpoint
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Input
                    label="Base FHIR R4 endpoint URL"
                    required
                    value={form.fhirEndpoint}
                    onChange={(e) => updateField('fhirEndpoint', e.target.value)}
                    inputClassName={FONT_MONO}
                  />
                </div>
                <Input
                  label="PACS DICOM gateway host"
                  value={form.pacsHost}
                  onChange={(e) => updateField('pacsHost', e.target.value)}
                  inputClassName={FONT_MONO}
                />
                <Input
                  label="Laboratory LIMS protocol adapter"
                  value={form.limsAdapter}
                  onChange={(e) => updateField('limsAdapter', e.target.value)}
                />
                <div className="sm:col-span-2">
                  <Input
                    type="select"
                    label="HIE polling frequency"
                    value={form.hl7PollingInterval}
                    onChange={(e) => updateField('hl7PollingInterval', e.target.value)}
                    options={[
                      { label: 'Every 15 seconds (Real-time)', value: '15' },
                      { label: 'Every 30 seconds (Balanced)', value: '30' },
                      { label: 'Every 60 seconds (Low bandwidth)', value: '60' },
                    ]}
                  />
                </div>
              </div>
            </div>
          </Card>

          <Card className="h-full" innerClassName="flex flex-col justify-between h-full gap-4">
            <div>
              <div className={cx('pb-4 mb-4 border-b', ORGANIC_SURFACES.hairline)}>
                <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
                  Connected interoperability bridges
                </h2>
                <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                  Live integration pipelines exchanging patient encounters, waveforms, and orders
                </p>
              </div>

              <div className="space-y-3">
                {INTEROP_BRIDGES.map((bridge) => (
                  <div
                    key={bridge.name}
                    className={cx(
                      'p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3',
                      ORGANIC_SURFACES.raised,
                      ORGANIC_SURFACES.hairline
                    )}
                  >
                    <div className="min-w-0">
                      <span className={cx('text-xs sm:text-sm font-medium block', ORGANIC_SURFACES.textPrimary)}>
                        {bridge.name}
                      </span>
                      <span className={cx('text-xs block mt-0.5', ORGANIC_SURFACES.textMuted)}>
                        {bridge.protocol} · <span className={FONT_MONO}>{bridge.latency}</span>
                      </span>
                    </div>
                    <Badges color={bridge.color} variant="soft" size="sm" rounded="pill" className="w-fit shrink-0">
                      {bridge.status}
                    </Badges>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={cx(
                'p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-xs',
                ORGANIC_SURFACES.raised,
                ORGANIC_SURFACES.hairline
              )}
            >
              <span className={ORGANIC_SURFACES.textMuted}>Transport encryption</span>
              <span className={cx(FONT_MONO, 'font-medium', ORGANIC_SURFACES.textPrimary)}>
                mTLS 1.3 · OAuth2 SMART-on-FHIR
              </span>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'shifts' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          <Card className="h-full" innerClassName="flex flex-col justify-between h-full gap-4">
            <div>
              <div className={cx('pb-4 mb-4 border-b', ORGANIC_SURFACES.hairline)}>
                <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
                  Daily shift rotations &amp; handoff windows
                </h2>
                <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                  Standard 30-minute overlap windows ensure continuity of inpatient care
                </p>
              </div>

              <div className="space-y-3">
                {SHIFT_ROTATIONS.map((shift) => (
                  <div
                    key={shift.name}
                    className={cx(
                      'p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3',
                      ORGANIC_SURFACES.raised,
                      ORGANIC_SURFACES.hairline
                    )}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className={cx('text-sm font-medium', ORGANIC_SURFACES.textPrimary)}>
                          {shift.name}
                        </h3>
                        <span className={cx(FONT_MONO, 'text-xs tabular-nums', ORGANIC_SURFACES.textMuted)}>
                          · {shift.coverage}
                        </span>
                      </div>
                      <p className={cx('text-xs mt-1', ORGANIC_SURFACES.textMuted)}>
                        {shift.notes}
                      </p>
                    </div>
                    <Badges color={shift.badgeColor} variant="soft" size="sm" rounded="pill" className="w-fit shrink-0">
                      <span className={FONT_MONO}>{shift.hours}</span>
                    </Badges>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="h-full" innerClassName="flex flex-col justify-between h-full gap-4">
            <div>
              <div className={cx('pb-4 mb-4 border-b', ORGANIC_SURFACES.hairline)}>
                <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
                  Acuity staffing safeguards
                </h2>
                <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                  Automated safety gates preventing ward under-staffing and clinician fatigue
                </p>
              </div>

              <div className="space-y-3">
                <SettingToggleRow
                  title="ICU 1:1 & 1:2 nurse ratio lock"
                  description="Restrict new critical care bed assignments if safe nurse-to-patient ratio would be exceeded."
                  checked={form.icuRatioLock}
                  onChange={(val) => updateField('icuRatioLock', val)}
                />
                <SettingToggleRow
                  title="Automated fatigue & overtime warnings"
                  description="Notify unit charge nurses whenever clinical staff exceed 12 consecutive hours on shift."
                  checked={form.overtimeAlerts}
                  onChange={(val) => updateField('overtimeAlerts', val)}
                />
              </div>
            </div>

            <div
              className={cx(
                'p-3.5 rounded-2xl border grid grid-cols-3 gap-3 text-center',
                ORGANIC_SURFACES.raised,
                ORGANIC_SURFACES.hairline
              )}
            >
              <div>
                <span className={cx('text-xs block', ORGANIC_SURFACES.textMuted)}>ICU target</span>
                <span className={cx(FONT_MONO, 'text-sm font-medium tabular-nums', ORGANIC_SURFACES.textPrimary)}>1:2</span>
              </div>
              <div>
                <span className={cx('text-xs block', ORGANIC_SURFACES.textMuted)}>ED trauma</span>
                <span className={cx(FONT_MONO, 'text-sm font-medium tabular-nums', ORGANIC_SURFACES.textPrimary)}>1:3</span>
              </div>
              <div>
                <span className={cx('text-xs block', ORGANIC_SURFACES.textMuted)}>General ward</span>
                <span className={cx(FONT_MONO, 'text-sm font-medium tabular-nums', ORGANIC_SURFACES.textPrimary)}>1:4</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          <Card className="h-full" innerClassName="flex flex-col justify-between h-full gap-4">
            <div>
              <div className={cx('pb-4 mb-4 border-b', ORGANIC_SURFACES.hairline)}>
                <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
                  HIPAA access controls &amp; biometrics
                </h2>
                <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                  Authentication locks, narcotic vault verification, and immutable chart auditing
                </p>
              </div>

              <div className="space-y-3">
                <SettingToggleRow
                  title="Pharmacy vault biometric dual-sign"
                  description="Require two authorized clinician fingerprint scans before Schedule II narcotics unlock."
                  checked={form.biometricVault}
                  onChange={(val) => updateField('biometricVault', val)}
                />
                <SettingToggleRow
                  title="Continuous HIPAA audit logging"
                  description="Record cryptographically signed events for every chart view, order, and export."
                  checked={form.auditLogging}
                  onChange={(val) => updateField('auditLogging', val)}
                />
                <SettingToggleRow
                  title="Hardware passkey MFA enforcement"
                  description="Require hardware security keys or biometric MFA for remote telehealth sessions."
                  checked={form.enforceMfa}
                  onChange={(val) => updateField('enforceMfa', val)}
                />
              </div>
            </div>

            <Input
              type="select"
              label="Workstation inactivity auto-lockout"
              value={form.sessionTimeout}
              onChange={(e) => updateField('sessionTimeout', e.target.value)}
              options={[
                { label: '60 seconds (Strict ER kiosks)', value: '60' },
                { label: '180 seconds (Hospital standard)', value: '180' },
                { label: '300 seconds (Admin offices)', value: '300' },
              ]}
            />
          </Card>

          <Card className="h-full" innerClassName="flex flex-col justify-between h-full gap-4">
            <div>
              <div className={cx('pb-4 mb-4 border-b', ORGANIC_SURFACES.hairline)}>
                <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
                  Role-based access tiers (RBAC)
                </h2>
                <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                  Active clinical permission groups enforced across EHR modules
                </p>
              </div>

              <div className="space-y-3">
                {RBAC_TIERS.map((tier) => (
                  <div
                    key={tier.role}
                    className={cx(
                      'p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3',
                      ORGANIC_SURFACES.raised,
                      ORGANIC_SURFACES.hairline
                    )}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={cx('text-xs sm:text-sm font-medium', ORGANIC_SURFACES.textPrimary)}>
                          {tier.role}
                        </span>
                        <span className={cx(FONT_MONO, 'text-xs', ORGANIC_SURFACES.textMuted)}>
                          ({tier.members})
                        </span>
                      </div>
                      <span className={cx('text-xs block mt-0.5', ORGANIC_SURFACES.textMuted)}>
                        {tier.scope}
                      </span>
                    </div>
                    <Badges color={tier.color} variant="soft" size="sm" rounded="pill" className="w-fit shrink-0">
                      {tier.badge}
                    </Badges>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={cx(
                'p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-xs',
                ORGANIC_SURFACES.raised,
                ORGANIC_SURFACES.hairline
              )}
            >
              <span className={ORGANIC_SURFACES.textMuted}>Archive retention window</span>
              <span className={cx(FONT_MONO, 'font-medium', ORGANIC_SURFACES.textPrimary)}>
                7 Years · AES-256 + SHA-256
              </span>
            </div>
          </Card>
        </div>
      )}

      {/* Hospital Audit Trail Modal */}
      <Modal
        open={showAuditModal}
        onClose={() => setShowAuditModal(false)}
        title="HIPAA security & compliance audit trail"
        description="Immutable cryptographic log of EHR record access, vault unlocks, and HL7 exchanges."
        size="lg"
        color="primary"
        primaryAction={{
          label: 'Close',
          onClick: () => setShowAuditModal(false),
        }}
      >
        <div className="space-y-3.5 text-xs pt-1">
          <div className={cx('divide-y divide-stone-200/70 dark:divide-white/10 border rounded-2xl overflow-hidden', ORGANIC_SURFACES.hairline)}>
            {MOCK_AUDIT_LOGS.map((log) => (
              <div key={log.id} className={cx('p-3.5 flex items-center justify-between gap-3', ORGANIC_SURFACES.raised)}>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={cx(FONT_MONO, 'text-xs', ORGANIC_SURFACES.textMuted)}>{log.id}</span>
                    <span className={cx('font-medium truncate', ORGANIC_SURFACES.textPrimary)}>{log.user}</span>
                  </div>
                  <p className={cx('truncate', ORGANIC_SURFACES.textSecondary)}>{log.event}</p>
                </div>
                <div className="text-end shrink-0">
                  <Badges color={log.color} variant="soft" size="sm" rounded="pill" className="mb-1">
                    {log.status}
                  </Badges>
                  <span className={cx(FONT_MONO, 'block text-xs', ORGANIC_SURFACES.textMuted)}>{log.time}</span>
                </div>
              </div>
            ))}
          </div>

          <div
            className={cx(
              'p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs',
              ORGANIC_SURFACES.raised,
              ORGANIC_SURFACES.hairline,
              ORGANIC_SURFACES.textSecondary
            )}
          >
            <span>
              Cryptographic checksum: <strong className={FONT_MONO}>SHA-256 (Valid)</strong>
            </span>
            <span>
              Retention policy: <strong className={FONT_MONO}>7 Years (HIPAA)</strong>
            </span>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default SettingsPage;
