import { useState, useEffect, useRef, useId } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HeartPulse,
  Users,
  Calendar,
  Clock,
  Bed,
  Activity,
  AlertTriangle,
  Plus,
  FlaskConical,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Radio,
  ShieldAlert,
  Maximize2,
} from 'lucide-react';
import Card from '../components/ui/card';
import Modal from '../components/ui/modals';
import Input from '../components/ui/input';
import Button from '../components/ui/buttons';
import Table from '../components/ui/table';
import {
  SparklineMetricCard,
  MonthlyBarChartCard,
  DonutChartCard,
  RadarChartCard,
} from '../components/ui/charts';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../lib/ui-helpers';
import { toast } from '../context/toast-context';
import { useTheme } from '../context/theme-context';
import heroGraphic from '../assets/logo/hero-graphic.png';
import avatar1 from '../assets/user/1.png';
import avatar2 from '../assets/user/2.png';
import avatar3 from '../assets/user/3.png';
import avatar4 from '../assets/user/4.png';
import overviewData from '../mockdata/overview.json';

const avatarMap = {
  'avatar-1': avatar1,
  'avatar-2': avatar2,
  'avatar-3': avatar3,
  'avatar-4': avatar4,
};

const ORGANIC_UNIT_COLORS = ['#047857', '#0f766e', '#b45309', '#0369a1', '#be123c', '#57534e'];

const ProgressBarSvg = ({ percent, barClass }) => (
  <svg
    viewBox="0 0 100 8"
    preserveAspectRatio="none"
    className="w-full h-2 rounded-full overflow-hidden"
    aria-hidden="true"
  >
    <rect width="100" height="8" rx="4" className="fill-stone-200 dark:fill-stone-800" />
    <rect width={Math.max(0, Math.min(percent, 100))} height="8" rx="4" className={barClass} />
  </svg>
);

const EcgWaveform = () => {
  const gridId = useId();
  return (
    <svg className="w-full h-full text-emerald-400" viewBox="0 0 600 100" preserveAspectRatio="none">
      <defs>
        <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#10b981" strokeOpacity="0.14" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="600" height="100" fill={`url(#${gridId})`} />
      <path
        d="M0,50 L50,50 L58,45 L62,55 L70,50 L85,50 L92,20 L98,85 L106,10 L112,58 L120,48 L128,50 L160,50 L180,50 L188,45 L192,55 L200,50 L215,50 L222,20 L228,85 L236,10 L242,58 L250,48 L258,50 L290,50 L310,50 L318,45 L322,55 L330,50 L345,50 L352,20 L358,85 L366,10 L372,58 L380,48 L388,50 L420,50 L440,50 L448,45 L452,55 L460,50 L475,50 L482,20 L488,85 L496,10 L502,58 L510,48 L518,50 L550,50 L600,50"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const SectionHeader = ({ icon: Icon, title, subtitle, actionLabel, onAction }) => (
  <div className={cx('flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b', ORGANIC_SURFACES.hairline)}>
    <div className="flex items-center gap-3 min-w-0">
      <div
        className={cx(
          'w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 backdrop-blur-md',
          ORGANIC_SURFACES.raised,
          ORGANIC_SURFACES.hairlineStrong,
          ORGANIC_SURFACES.textSecondary
        )}
      >
        <Icon size={16} strokeWidth={1.5} />
      </div>
      <div className="min-w-0">
        <h3 className={cx('text-sm font-medium truncate', ORGANIC_SURFACES.textPrimary)}>
          {title}
        </h3>
        {subtitle && (
          <p className={cx('text-xs truncate mt-0.5', ORGANIC_SURFACES.textMuted)}>{subtitle}</p>
        )}
      </div>
    </div>
    {actionLabel && onAction && (
      <Button
        variant="glass"
        color="secondary"
        size="xs"
        rounded="full"
        rightIcon={<ChevronRight size={14} strokeWidth={1.5} className="rtl:rotate-180" />}
        onClick={onAction}
        className="self-start sm:self-auto shrink-0"
      >
        {actionLabel}
      </Button>
    )}
  </div>
);

export const Overview = () => {
  const navigate = useNavigate();
  const { primaryColor } = useTheme();

  const [selectedPatientIndex, setSelectedPatientIndex] = useState(0);
  const [urgentTab, setUrgentTab] = useState('labs');
  const [rosterTab, setRosterTab] = useState('consults');
  const [pagedStaff, setPagedStaff] = useState({});
  const pageTimersRef = useRef({});

  const [showAdmitModal, setShowAdmitModal] = useState(false);
  const [showBroadcastModal, setShowBroadcastModal] = useState(false);
  const [selectedTelemetryModal, setSelectedTelemetryModal] = useState(null);

  const [admissionsList, setAdmissionsList] = useState(overviewData.recentAdmissions);

  const [newAdmit, setNewAdmit] = useState({
    patient: '',
    age: 45,
    gender: 'Male',
    doctor: 'Dr. Sarah Mitchell',
    department: 'Cardiology',
    wardBed: 'CCU-Bed 05',
    acuity: 'Level 2 · Urgent',
  });

  const [broadcastCode, setBroadcastCode] = useState('Code Blue (Cardiac Arrest)');
  const [broadcastDept, setBroadcastDept] = useState('All Critical Care Facilities');
  const [broadcastNotes, setBroadcastNotes] = useState(
    'Immediate resuscitation team dispatch required.'
  );

  const handlePageStaff = (idx) => {
    const doc = onDutyStaff[idx];
    setPagedStaff((prev) => ({ ...prev, [idx]: true }));
    toast.info(
      `Radio pager alert sent to ${doc?.name || 'Physician'} at ${doc?.station || 'Assigned station'}`
    );
    clearTimeout(pageTimersRef.current[idx]);
    pageTimersRef.current[idx] = setTimeout(() => {
      setPagedStaff((prev) => ({ ...prev, [idx]: false }));
    }, 3000);
  };

  const handleQuickAdmitSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!newAdmit.patient.trim()) {
      toast.error('Please enter the patient name');
      return;
    }

    const newEncId = `ENC-${Math.floor(10900 + Math.random() * 500)}`;
    const newPatId = `P-${Math.floor(10700 + Math.random() * 300)}`;

    const acuityColorMap = {
      'Level 1 · Resus': 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-400 border-red-200 dark:border-red-900',
      'Level 2 · Urgent': 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-400 border-red-200 dark:border-red-900',
      'Level 3 · Emergent': 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400 border-amber-200 dark:border-amber-900',
      'Level 4 · Routine': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900',
    };

    const newRecord = {
      id: newEncId,
      patientId: newPatId,
      patient: newAdmit.patient.trim(),
      doctor: newAdmit.doctor,
      department: newAdmit.department,
      wardBed: newAdmit.wardBed,
      acuity: newAdmit.acuity,
      acuityColor: acuityColorMap[newAdmit.acuity] || acuityColorMap['Level 2 · Urgent'],
      status: 'Admitted',
      statusColor: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900',
    };

    setAdmissionsList((prev) => [newRecord, ...prev]);
    setShowAdmitModal(false);
    setNewAdmit({
      patient: '',
      age: 45,
      gender: 'Male',
      doctor: 'Dr. Sarah Mitchell',
      department: 'Cardiology',
      wardBed: 'CCU-Bed 05',
      acuity: 'Level 2 · Urgent',
    });

    toast.success(
      `Inpatient ${newRecord.patient} (${newPatId}) admitted to ${newRecord.wardBed}`
    );
  };

  const handleSendBroadcast = () => {
    setShowBroadcastModal(false);
    toast.warning(`${broadcastCode} activated across ${broadcastDept}`);
  };

  useEffect(() => {
    const timers = pageTimersRef.current;
    return () => {
      Object.values(timers).forEach(clearTimeout);
    };
  }, []);

  const {
    admissionTrends,
    bedDistribution,
    telemetryPatients,
    wardsData,
    statLabAlerts,
    emergencyTriageQueue,
    todayAppointments,
    qualityMetrics,
  } = overviewData;

  const organicBedDistribution = bedDistribution.map((item, idx) => ({
    ...item,
    color: ORGANIC_UNIT_COLORS[idx % ORGANIC_UNIT_COLORS.length],
  }));

  const onDutyStaff = overviewData.onDutyStaff.map((doc) => ({
    ...doc,
    avatar: avatarMap[doc.avatarId] || avatar1,
  }));

  const currentPatient = telemetryPatients[selectedPatientIndex] || telemetryPatients[0];
  const innerTileClass =
    'rounded-xl bg-white/35 dark:bg-white/5 border border-white/50 dark:border-white/10 backdrop-blur-md ring-1 ring-inset ring-white/50 dark:ring-white/5';

  const admissionColumns = [
    {
      key: 'patient',
      title: 'Patient & ID',
      render: (_, row) => (
        <div className="whitespace-nowrap">
          <div className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>{row.patient}</div>
          <div className={cx(FONT_MONO, 'text-xs tabular-nums', ORGANIC_SURFACES.textMuted)}>
            {row.patientId} · {row.id}
          </div>
        </div>
      ),
    },
    {
      key: 'doctor',
      title: 'Attending & dept',
      render: (_, row) => (
        <div className="whitespace-nowrap">
          <div className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>{row.doctor}</div>
          <div className={cx('text-xs', ORGANIC_SURFACES.textMuted)}>{row.department}</div>
        </div>
      ),
    },
    {
      key: 'wardBed',
      title: 'Ward / bed',
      render: (val) => (
        <span className={cx(FONT_MONO, 'text-xs tabular-nums whitespace-nowrap', ORGANIC_SURFACES.textSecondary)}>
          {val}
        </span>
      ),
    },
    {
      key: 'acuity',
      title: 'Acuity',
      render: (_, row) => (
        <span className={cx('px-2.5 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap', row.acuityColor)}>
          {row.acuity}
        </span>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      align: 'right',
      render: (_, row) => (
        <span className={cx('px-2.5 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap', row.statusColor)}>
          {row.status}
        </span>
      ),
    },
  ];

  return (
    <div className="px-4 sm:px-5 lg:px-6 pt-4 sm:pt-5 pb-6 space-y-5 max-w-full">
      {/* ─── Header & Primary Actions ─── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="min-w-0">
          <h1
            className={cx(
              FONT_DISPLAY,
              'text-2xl sm:text-3xl font-medium tracking-tight leading-tight',
              ORGANIC_SURFACES.textPrimary
            )}
          >
            Hospital operations
          </h1>
          <p className={cx('text-sm mt-1', ORGANIC_SURFACES.textMuted)}>
            PulseCare Metro Medical Center · Day shift (07:00 – 19:00)
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap shrink-0">
          <Button
            variant="glass"
            color="danger"
            size="sm"
            rounded="full"
            leftIcon={<Radio size={15} strokeWidth={1.5} />}
            onClick={() => setShowBroadcastModal(true)}
          >
            Broadcast
          </Button>

          <Button
            variant="solid"
            intent="primary"
            size="sm"
            rounded="full"
            leftIcon={<Plus size={15} strokeWidth={1.75} />}
            onClick={() => setShowAdmitModal(true)}
          >
            Admit patient
          </Button>
        </div>
      </div>

      {/* ─── Row 1: Hero Shift Summary (7 Cols) + 2x2 KPI Grid (5 Cols) ─── */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        <Card
          padding="p-3.5 sm:p-4"
          className="xl:col-span-7 relative h-full bg-primary/10 dark:bg-primary/15 border-primary/25 rounded-3xl shadow-xl shadow-stone-900/5 dark:shadow-black/40"
          innerClassName="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch h-full"
        >
          {/* Left: Shift Briefing & Occupancy Control */}
          <div className="md:col-span-7 p-2 sm:p-3 flex flex-col justify-center gap-3.5">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary/15 border border-primary/25 text-primary-700 dark:text-primary-300 backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                <span>Day shift · Code Green</span>
              </span>

              <h2
                className={cx(
                  FONT_DISPLAY,
                  'text-xl sm:text-2xl font-semibold tracking-tight leading-snug mt-3',
                  ORGANIC_SURFACES.textPrimary
                )}
              >
                {statLabAlerts.length} STAT lab alerts and {emergencyTriageQueue.length} triage cases active
              </h2>
              <p className={cx('text-xs sm:text-sm leading-relaxed mt-1.5 max-w-md', ORGANIC_SURFACES.textSecondary)}>
                1,284 of 1,450 licensed beds occupied across 24 surgical suites · 166 beds ready for admission.
              </p>

              <div className="mt-3.5">
                <Button
                  variant="solid"
                  intent="primary"
                  size="sm"
                  rounded="full"
                  rightIcon={<ArrowRight size={14} strokeWidth={1.75} className="rtl:rotate-180" />}
                  onClick={() => navigate('/wards')}
                >
                  Manage wards
                </Button>
              </div>
            </div>

            <div
              className={cx(
                'flex items-center gap-3 px-3.5 py-2.5 rounded-2xl border backdrop-blur-md max-w-xs',
                ORGANIC_SURFACES.raised,
                ORGANIC_SURFACES.hairline
              )}
            >
              <div className="flex-1 min-w-0">
                <ProgressBarSvg percent={88} barClass="fill-primary" />
              </div>
              <span className={cx(FONT_MONO, 'text-xs font-semibold tabular-nums shrink-0', ORGANIC_SURFACES.textPrimary)}>
                1,284 / 1,450
              </span>
              <span className={cx(FONT_MONO, 'text-xs font-semibold text-primary tabular-nums shrink-0')}>
                88%
              </span>
            </div>
          </div>

          {/* Right: Two Orbital Rings + Floating Artwork */}
          <div className="md:col-span-5 relative flex items-center justify-center min-h-48">
            <div
              className="absolute w-44 h-44 rounded-full bg-primary/20 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute w-52 h-52 rounded-full border border-white/45 dark:border-white/15 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute w-36 h-36 rounded-full border border-primary/30 pointer-events-none"
              aria-hidden="true"
            />

            <motion.img
              src={heroGraphic}
              alt="Clinical operations overview"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-full max-w-xs h-44 md:h-52 object-contain scale-105 drop-shadow-2xl select-none"
            />
          </div>
        </Card>

        <div className="xl:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SparklineMetricCard
            title="Inpatient census"
            value="1,284"
            change="+3.8%"
            positive={true}
            subtitle="vs last month"
            color={primaryColor}
            icon={Users}
            data={[1120, 1150, 1140, 1180, 1210, 1190, 1240, 1220, 1260, 1284]}
          />
          <SparklineMetricCard
            title="Today's consults"
            value="342"
            change="+14.2%"
            positive={true}
            subtitle="280 completed"
            color="#0369a1"
            icon={Calendar}
            data={[280, 295, 310, 300, 320, 315, 330, 325, 338, 342]}
          />
          <SparklineMetricCard
            title="Critical care (ICU)"
            value="28 / 32"
            change="4 open"
            positive={true}
            subtitle="87.5% occupied"
            color="#be123c"
            icon={HeartPulse}
            data={[24, 25, 27, 26, 28, 29, 28, 30, 29, 28]}
          />
          <SparklineMetricCard
            title="Avg. triage wait"
            value="9.4 min"
            change="-18.5%"
            positive={true}
            subtitle="vs 15 min goal"
            color="#b45309"
            icon={Clock}
            data={[14.2, 13.5, 12.8, 12.0, 11.4, 11.0, 10.5, 10.2, 9.8, 9.4]}
          />
        </div>
      </div>

      {/* ─── Row 2: Primary Analytics: Monthly Admissions Bar Chart (8 Cols) + Bed Occupancy Donut (4 Cols) ─── */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        <div className="xl:col-span-8">
          <MonthlyBarChartCard
            title="Hospital admissions"
            subtitle="1,482 patients in December · 12-month inpatient inflow"
            data={admissionTrends}
            dataKey="value"
            labelKey="label"
            color={primaryColor}
          />
        </div>

        <div className="xl:col-span-4">
          <DonutChartCard
            title="Bed occupancy"
            subtitle="Distribution across 6 clinical units"
            data={organicBedDistribution}
            totalLabel="Active beds"
            actionLabel="View"
            onAction={() => navigate('/wards')}
          />
        </div>
      </div>

      {/* ─── Row 3: Bedside Vitals Telemetry (8 Cols) + Ward Bed Occupancy (4 Cols) ─── */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        <Card className="xl:col-span-8 h-full" innerClassName="flex flex-col justify-between h-full">
          <div>
            <div className={cx('flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b', ORGANIC_SURFACES.hairline)}>
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={cx(
                    'w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 backdrop-blur-md',
                    ORGANIC_SURFACES.raised,
                    ORGANIC_SURFACES.hairlineStrong,
                    ORGANIC_SURFACES.textSecondary
                  )}
                >
                  <Activity size={16} strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className={cx('text-sm font-medium truncate', ORGANIC_SURFACES.textPrimary)}>
                      Live bedside telemetry
                    </h3>
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                  </div>
                  <p className={cx('text-xs truncate mt-0.5', ORGANIC_SURFACES.textMuted)}>
                    Continuous biometric feed from intensive care monitors
                  </p>
                </div>
              </div>

              <div
                className={cx(
                  'inline-flex items-center gap-1 p-1 rounded-full border backdrop-blur-md overflow-x-auto scrollbar-none w-full sm:w-auto',
                  ORGANIC_SURFACES.raised,
                  ORGANIC_SURFACES.hairlineStrong,
                  ORGANIC_SURFACES.glassRim
                )}
              >
                {telemetryPatients.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPatientIndex(idx)}
                    className={cx(
                      'flex-1 sm:flex-initial text-center px-3 py-1 rounded-full text-xs font-medium transition duration-150 whitespace-nowrap cursor-pointer shrink-0',
                      selectedPatientIndex === idx
                        ? 'bg-primary text-white shadow-xs shadow-primary/30'
                        : 'text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
                    )}
                  >
                    {p.bed.includes('-') ? p.bed.split('-')[1] : p.bed}
                  </button>
                ))}
              </div>
            </div>

            {/* Patient Strip */}
            <div className={cx('p-3.5 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3', innerTileClass)}>
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-9 h-9 rounded-full bg-primary/15 border border-primary/25 text-primary-700 dark:text-primary-300 flex items-center justify-center font-medium text-xs shrink-0">
                  {currentPatient.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={cx('font-medium text-sm truncate', ORGANIC_SURFACES.textPrimary)}>
                      {currentPatient.name}
                    </span>
                    <span className={cx('text-xs shrink-0', ORGANIC_SURFACES.textMuted)}>
                      {currentPatient.age}y · {currentPatient.gender}
                    </span>
                    <span className={cx(FONT_MONO, 'text-xs shrink-0 tabular-nums', ORGANIC_SURFACES.textMuted)}>
                      {currentPatient.id}
                    </span>
                  </div>
                  <p className={cx('text-xs truncate mt-0.5', ORGANIC_SURFACES.textSecondary)}>
                    {currentPatient.bed} · {currentPatient.diagnosis}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto shrink-0">
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 whitespace-nowrap">
                  {currentPatient.ecgCondition}
                </span>
                <Button
                  iconOnly
                  size="xs"
                  rounded="full"
                  variant="glass"
                  color="secondary"
                  onClick={() => setSelectedTelemetryModal(currentPatient)}
                  title="Expand telemetry waveform"
                  aria-label="Expand telemetry waveform"
                >
                  <Maximize2 size={14} strokeWidth={1.5} />
                </Button>
              </div>
            </div>

            {/* ECG Waveform Canvas */}
            <div className="relative rounded-xl bg-stone-950 p-4 border border-stone-800 overflow-hidden mb-4">
              <div className="relative z-10 flex items-center justify-between text-xs text-emerald-400 mb-2 font-mono flex-wrap gap-2">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Lead II · 25mm/s · 10mm/mV</span>
                </span>
                <span className="font-medium tabular-nums">{currentPatient.hr} BPM</span>
              </div>

              <div className="relative w-full h-20 sm:h-24 overflow-hidden flex items-center">
                <EcgWaveform />
                <motion.div
                  animate={{ x: ['-100%', '800%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-0 bottom-0 w-10 bg-gradient-to-r from-transparent to-emerald-400/30 pointer-events-none"
                />
              </div>
            </div>

            {/* Vitals Readout */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { label: 'Heart rate', val: currentPatient.hr, note: 'Normal' },
                { label: 'Blood pressure', val: currentPatient.bp, note: 'MAP 90' },
                { label: 'Pulse SpO2', val: `${currentPatient.spo2}%`, note: 'Optimal' },
                { label: 'Respiration', val: currentPatient.rr, note: 'Resting' },
                { label: 'Body temp', val: `${currentPatient.temp}°F`, note: 'Normothermic' },
              ].map((v, idx) => (
                <div
                  key={v.label}
                  className={cx(
                    'p-3 text-center',
                    innerTileClass,
                    idx === 4 && 'col-span-2 sm:col-span-1'
                  )}
                >
                  <span className="text-xs block truncate text-stone-500 dark:text-stone-400">
                    {v.label}
                  </span>
                  <div className="text-lg font-medium tabular-nums mt-1 text-stone-900 dark:text-stone-100">
                    {v.val}
                  </div>
                  <span className="text-xs block mt-0.5 text-stone-500 dark:text-stone-400">
                    {v.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Ward Bed Occupancy (4 Cols) */}
        <Card className="xl:col-span-4 h-full" innerClassName="flex flex-col justify-between h-full">
          <div>
            <SectionHeader
              icon={Bed}
              title="Ward bed occupancy"
              subtitle="88% total capacity"
            />

            <div className="space-y-4">
              {wardsData.map((ward, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-medium truncate text-stone-900 dark:text-stone-100">
                      {ward.name}
                    </span>
                    <span className={cx(FONT_MONO, 'shrink-0 tabular-nums text-stone-500 dark:text-stone-400')}>
                      {ward.occupied}/{ward.total} ({ward.rate}%)
                    </span>
                  </div>
                  <ProgressBarSvg
                    percent={ward.rate}
                    barClass={
                      ward.rate > 90
                        ? 'fill-red-600 dark:fill-red-500'
                        : ward.rate > 80
                          ? 'fill-amber-600 dark:fill-amber-500'
                          : 'fill-primary'
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-6 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between text-xs gap-2">
            <span className="tabular-nums text-stone-500 dark:text-stone-400">
              364 active beds
            </span>
            <button
              type="button"
              onClick={() => navigate('/wards')}
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline cursor-pointer"
            >
              <span>41 ready · Manage wards</span>
              <ChevronRight size={14} strokeWidth={1.5} className="rtl:rotate-180" />
            </button>
          </div>
        </Card>
      </div>

      {/* ─── Row 4: Unified Operations Queues (Labs/Triage Tabs + Consults/Staff Tabs) ─── */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        {/* Urgent Queues Card */}
        <Card className="xl:col-span-6 h-full" innerClassName="flex flex-col justify-between h-full gap-4">
          <div>
            <div className={cx('flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b', ORGANIC_SURFACES.hairline)}>
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl border border-primary/25 bg-primary/15 text-primary-700 dark:text-primary-300 flex items-center justify-center shrink-0">
                  {urgentTab === 'labs' ? <FlaskConical size={16} strokeWidth={1.5} /> : <AlertTriangle size={16} strokeWidth={1.5} />}
                </div>
                <div className="min-w-0">
                  <h3 className={cx('text-sm font-medium truncate', ORGANIC_SURFACES.textPrimary)}>
                    {urgentTab === 'labs' ? 'STAT lab alerts' : 'Emergency triage queue'}
                  </h3>
                  <p className={cx('text-xs truncate mt-0.5', ORGANIC_SURFACES.textMuted)}>
                    {urgentTab === 'labs'
                      ? 'Critical laboratory values requiring review'
                      : 'High-acuity intake awaiting bay assignment'}
                  </p>
                </div>
              </div>

              <div
                className={cx(
                  'inline-flex items-center gap-1 p-1 rounded-full border backdrop-blur-md self-start sm:self-auto shrink-0',
                  ORGANIC_SURFACES.raised,
                  ORGANIC_SURFACES.hairlineStrong,
                  ORGANIC_SURFACES.glassRim
                )}
              >
                {[
                  { id: 'labs', label: `Labs (${statLabAlerts.length})` },
                  { id: 'triage', label: `Triage (${emergencyTriageQueue.length})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setUrgentTab(tab.id)}
                    className={cx(
                      'px-3 py-1 rounded-full text-xs font-medium transition duration-150 cursor-pointer whitespace-nowrap',
                      urgentTab === tab.id
                        ? 'bg-primary text-white shadow-xs shadow-primary/30'
                        : 'text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {urgentTab === 'labs' ? (
              <div className="space-y-2.5">
                {statLabAlerts.map((alert, idx) => (
                  <div
                    key={idx}
                    className={cx('p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3', innerTileClass)}
                  >
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={cx('font-medium text-xs', ORGANIC_SURFACES.textPrimary)}>{alert.test}</span>
                        <span className={cx('px-2 py-0.5 rounded-full text-xs font-medium border shrink-0', alert.flagColor)}>
                          {alert.flag}
                        </span>
                      </div>
                      <div className={cx(FONT_MONO, 'text-xs truncate tabular-nums', ORGANIC_SURFACES.textSecondary)}>
                        Observed: <strong className="font-medium text-rose-600 dark:text-rose-400">{alert.value}</strong> · Baseline: {alert.threshold}
                      </div>
                      <p className={cx('text-xs truncate', ORGANIC_SURFACES.textMuted)}>
                        {alert.patient} · {alert.ward} · {alert.physician}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
                      <span className={cx(FONT_MONO, 'text-xs', ORGANIC_SURFACES.textMuted)}>{alert.time}</span>
                      <Button
                        variant="glass"
                        color="secondary"
                        size="xs"
                        rounded="full"
                        onClick={() => navigate('/lab-results')}
                      >
                        Review
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-2.5">
                {emergencyTriageQueue.map((item, idx) => (
                  <div key={idx} className={cx('p-3.5', innerTileClass)}>
                    <div className="flex items-center justify-between mb-1.5 gap-2">
                      <span className={cx('text-xs font-medium px-2.5 py-0.5 rounded-full', item.color)}>
                        {item.acuity}
                      </span>
                      <span className={cx(FONT_MONO, 'text-xs tabular-nums', ORGANIC_SURFACES.textMuted)}>
                        Wait: {item.wait}
                      </span>
                    </div>
                    <h4 className={cx('text-sm font-medium truncate', ORGANIC_SURFACES.textPrimary)}>{item.patient}</h4>
                    <p className={cx('text-xs mt-0.5 truncate', ORGANIC_SURFACES.textSecondary)}>{item.complaint}</p>
                    <div className={cx('flex items-center justify-between mt-3 pt-2.5 border-t text-xs flex-wrap gap-2', ORGANIC_SURFACES.hairline, ORGANIC_SURFACES.textMuted)}>
                      <span>
                        Assigned: <span className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>{item.bay}</span>
                      </span>
                      <span>
                        Attending: <span className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>{item.physician}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={cx('pt-3 border-t flex items-center justify-between text-xs', ORGANIC_SURFACES.hairline)}>
            <span className={ORGANIC_SURFACES.textMuted}>
              {urgentTab === 'labs' ? 'Automated critical callback active' : 'Real-time trauma triage feed'}
            </span>
            <Button
              variant="ghost"
              color="primary"
              size="xs"
              rounded="full"
              rightIcon={<ChevronRight size={14} strokeWidth={1.5} className="rtl:rotate-180" />}
              onClick={() => navigate(urgentTab === 'labs' ? '/lab-results' : '/emergency')}
            >
              {urgentTab === 'labs' ? 'Open diagnostics' : 'Open triage board'}
            </Button>
          </div>
        </Card>

        {/* Consultations & On-Duty Staff Card */}
        <Card className="xl:col-span-6 h-full" innerClassName="flex flex-col justify-between h-full gap-4">
          <div>
            <div className={cx('flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b', ORGANIC_SURFACES.hairline)}>
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl border border-primary/25 bg-primary/15 text-primary-700 dark:text-primary-300 flex items-center justify-center shrink-0">
                  {rosterTab === 'consults' ? <Calendar size={16} strokeWidth={1.5} /> : <Users size={16} strokeWidth={1.5} />}
                </div>
                <div className="min-w-0">
                  <h3 className={cx('text-sm font-medium truncate', ORGANIC_SURFACES.textPrimary)}>
                    {rosterTab === 'consults' ? "Today's consultations" : 'On-duty medical staff'}
                  </h3>
                  <p className={cx('text-xs truncate mt-0.5', ORGANIC_SURFACES.textMuted)}>
                    {rosterTab === 'consults'
                      ? 'Outpatient appointments and specialty rounds'
                      : 'Department leads active on current shift'}
                  </p>
                </div>
              </div>

              <div
                className={cx(
                  'inline-flex items-center gap-1 p-1 rounded-full border backdrop-blur-md self-start sm:self-auto shrink-0',
                  ORGANIC_SURFACES.raised,
                  ORGANIC_SURFACES.hairlineStrong,
                  ORGANIC_SURFACES.glassRim
                )}
              >
                {[
                  { id: 'consults', label: `Consults (${todayAppointments.length})` },
                  { id: 'staff', label: `Staff (${onDutyStaff.length})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setRosterTab(tab.id)}
                    className={cx(
                      'px-3 py-1 rounded-full text-xs font-medium transition duration-150 cursor-pointer whitespace-nowrap',
                      rosterTab === tab.id
                        ? 'bg-primary text-white shadow-xs shadow-primary/30'
                        : 'text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {rosterTab === 'consults' ? (
              <div className="space-y-2.5">
                {todayAppointments.map((apt, idx) => (
                  <div key={idx} className={cx('p-3 flex items-center justify-between gap-3', innerTileClass)}>
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-12 text-center shrink-0">
                        <span className={cx(FONT_MONO, 'text-xs font-medium tabular-nums block', ORGANIC_SURFACES.textPrimary)}>
                          {apt.time.split(' ')[0]}
                        </span>
                        <span className={cx('text-xs', ORGANIC_SURFACES.textMuted)}>
                          {apt.time.split(' ')[1]}
                        </span>
                      </div>
                      <div className="w-px h-8 bg-stone-300/60 dark:bg-white/10 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className={cx('text-xs font-medium truncate', ORGANIC_SURFACES.textPrimary)}>{apt.patient}</p>
                          <span className={cx(FONT_MONO, 'text-xs shrink-0', ORGANIC_SURFACES.textMuted)}>{apt.id}</span>
                        </div>
                        <p className={cx('text-xs truncate mt-0.5', ORGANIC_SURFACES.textSecondary)}>
                          {apt.type} · {apt.dept} ({apt.doctor})
                        </p>
                      </div>
                    </div>

                    <span className={cx('px-2.5 py-0.5 rounded-full text-xs font-medium border shrink-0 whitespace-nowrap', apt.statusColor)}>
                      {apt.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-2.5">
                {onDutyStaff.map((doc, idx) => (
                  <div key={idx} className={cx('p-3 flex items-center justify-between gap-3', innerTileClass)}>
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="relative shrink-0">
                        <img
                          src={doc.avatar}
                          alt={doc.name}
                          className="w-10 h-10 rounded-full object-cover border border-white/70 dark:border-white/20"
                        />
                        <span
                          className={cx(
                            'absolute -bottom-0.5 -end-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white dark:ring-stone-900',
                            doc.status === 'On Duty'
                              ? 'bg-emerald-500'
                              : 'bg-rose-500'
                          )}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className={cx('text-xs font-medium truncate', ORGANIC_SURFACES.textPrimary)}>{doc.name}</p>
                          <span className={cx('px-2 py-0.5 rounded-full text-xs font-medium border shrink-0 whitespace-nowrap', doc.statusColor)}>
                            {doc.status}
                          </span>
                        </div>
                        <p className={cx('text-xs truncate mt-0.5', ORGANIC_SURFACES.textSecondary)}>
                          {doc.role} · {doc.department}
                        </p>
                        <div className={cx(FONT_MONO, 'flex items-center gap-2 text-xs mt-0.5 truncate', ORGANIC_SURFACES.textMuted)}>
                          <span className="truncate">{doc.station}</span>
                          <span className="shrink-0">·</span>
                          <span className="shrink-0 font-sans tabular-nums">{doc.patients} patients</span>
                        </div>
                      </div>
                    </div>

                    <Button
                      variant={pagedStaff[idx] ? 'solid' : 'glass'}
                      color={pagedStaff[idx] ? 'success' : 'primary'}
                      size="xs"
                      rounded="full"
                      leftIcon={
                        pagedStaff[idx] ? (
                          <CheckCircle2 size={13} strokeWidth={1.75} />
                        ) : (
                          <Radio size={13} strokeWidth={1.5} />
                        )
                      }
                      onClick={() => handlePageStaff(idx)}
                    >
                      {pagedStaff[idx] ? 'Paged' : 'Page'}
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={cx('pt-3 border-t flex items-center justify-between text-xs', ORGANIC_SURFACES.hairline)}>
            <span className={ORGANIC_SURFACES.textMuted}>
              {rosterTab === 'consults' ? 'Day rotation clinic queue' : 'Priority radio pager linked'}
            </span>
            <Button
              variant="ghost"
              color="primary"
              size="xs"
              rounded="full"
              rightIcon={<ChevronRight size={14} strokeWidth={1.5} className="rtl:rotate-180" />}
              onClick={() => navigate(rosterTab === 'consults' ? '/appointments' : '/staff')}
            >
              {rosterTab === 'consults' ? 'Full schedule' : 'Staff directory'}
            </Button>
          </div>
        </Card>
      </div>

      {/* ─── Row 5: Recent Admissions Table (8 Cols) + Quality Radar (4 Cols) ─── */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        <div className="xl:col-span-8">
          <Card padding="p-0" className="h-full overflow-hidden" innerClassName="flex flex-col h-full">
            <div className="p-5 sm:p-6 pb-4">
              <SectionHeader
                icon={Activity}
                title="Recent inpatient admissions"
                subtitle="Live clinical intake, attending assignment, and acuity"
                actionLabel="Full registry"
                onAction={() => navigate('/patients')}
              />
            </div>

            <div className="block md:hidden px-5 pb-5 space-y-2.5">
              {admissionsList.map((row) => (
                <div key={row.id} className={cx('p-3 space-y-2', innerTileClass)}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <span className={cx('font-medium text-xs block truncate', ORGANIC_SURFACES.textPrimary)}>
                        {row.patient}
                      </span>
                      <span className={cx(FONT_MONO, 'text-xs tabular-nums', ORGANIC_SURFACES.textMuted)}>
                        {row.patientId} · {row.id}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className={cx('px-2 py-0.5 rounded-full text-xs font-medium border', row.acuityColor)}>
                        {row.acuity}
                      </span>
                      <span className={cx('px-2 py-0.5 rounded-full text-xs font-medium border', row.statusColor)}>
                        {row.status}
                      </span>
                    </div>
                  </div>
                  <div className={cx('flex items-center justify-between text-xs pt-2 border-t', ORGANIC_SURFACES.hairline, ORGANIC_SURFACES.textSecondary)}>
                    <span className="truncate pe-2">
                      {row.doctor} · {row.department}
                    </span>
                    <span className={cx(FONT_MONO, 'shrink-0 tabular-nums', ORGANIC_SURFACES.textMuted)}>
                      {row.wardBed}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden md:block flex-1">
              <Table columns={admissionColumns} data={admissionsList} rowKey="id" />
            </div>
          </Card>
        </div>

        <div className="xl:col-span-4">
          <RadarChartCard
            title="Clinical safety & quality"
            subtitle="Joint Commission compliance scorecards"
            metrics={qualityMetrics}
            color={primaryColor}
          />
        </div>
      </div>

      {/* ─── Modal 1: Quick Inpatient Admission Intake ─── */}
      <Modal
        variant="glass"
        open={showAdmitModal}
        onClose={() => setShowAdmitModal(false)}
        title="Quick inpatient admission"
        description="Assign inpatient registry and bed directly from operations"
        size="md"
        color="primary"
        footer={
          <div className="flex items-center justify-end gap-2.5 w-full">
            <Button variant="glass" color="secondary" size="sm" rounded="full" onClick={() => setShowAdmitModal(false)}>
              Cancel
            </Button>
            <Button variant="solid" intent="primary" size="sm" rounded="full" onClick={handleQuickAdmitSubmit}>
              Complete admission
            </Button>
          </div>
        }
      >
        <form onSubmit={handleQuickAdmitSubmit} className="space-y-3.5 text-xs">
          <Input
            id="admit-patient"
            label="Patient full name"
            required
            placeholder="e.g. Jonathan Hayes"
            variant="glass"
            size="sm"
            value={newAdmit.patient}
            onChange={(e) => setNewAdmit({ ...newAdmit, patient: e.target.value })}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              id="admit-age"
              label="Age"
              type="number"
              min={1}
              max={120}
              variant="glass"
              size="sm"
              value={newAdmit.age}
              onChange={(e) => setNewAdmit({ ...newAdmit, age: e.target.value })}
            />
            <Input
              id="admit-gender"
              label="Gender"
              type="select"
              variant="glass"
              size="sm"
              value={newAdmit.gender}
              onChange={(e) => setNewAdmit({ ...newAdmit, gender: e.target.value })}
              options={['Male', 'Female', 'Other']}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              id="admit-department"
              label="Department"
              type="select"
              variant="glass"
              size="sm"
              value={newAdmit.department}
              onChange={(e) => setNewAdmit({ ...newAdmit, department: e.target.value })}
              options={[
                'Cardiology',
                'Intensive Care Unit',
                'Emergency & Trauma',
                'Neurology',
                'Surgical Recovery',
              ]}
            />
            <Input
              id="admit-bed"
              label="Assigned bed"
              placeholder="e.g. ICU-04"
              variant="glass"
              size="sm"
              value={newAdmit.wardBed}
              onChange={(e) => setNewAdmit({ ...newAdmit, wardBed: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              id="admit-doctor"
              label="Attending physician"
              type="select"
              variant="glass"
              size="sm"
              value={newAdmit.doctor}
              onChange={(e) => setNewAdmit({ ...newAdmit, doctor: e.target.value })}
              options={[
                { value: 'Dr. Sarah Mitchell', label: 'Dr. Sarah Mitchell (Cardiology)' },
                { value: 'Dr. Marcus Vance', label: 'Dr. Marcus Vance (Trauma / ER)' },
                { value: 'Dr. Priya Patel', label: 'Dr. Priya Patel (Critical Care)' },
                { value: 'Dr. Carlos Mendez', label: 'Dr. Carlos Mendez (Neurology)' },
              ]}
            />
            <Input
              id="admit-acuity"
              label="Triage acuity"
              type="select"
              variant="glass"
              size="sm"
              value={newAdmit.acuity}
              onChange={(e) => setNewAdmit({ ...newAdmit, acuity: e.target.value })}
              options={[
                { value: 'Level 1 · Resus', label: 'Level 1 · Resuscitation' },
                { value: 'Level 2 · Urgent', label: 'Level 2 · Urgent' },
                { value: 'Level 3 · Emergent', label: 'Level 3 · Emergent' },
                { value: 'Level 4 · Routine', label: 'Level 4 · Routine' },
              ]}
            />
          </div>
        </form>
      </Modal>

      {/* ─── Modal 2: Hospital Emergency Code Broadcast ─── */}
      <Modal
        variant="glass"
        open={showBroadcastModal}
        onClose={() => setShowBroadcastModal(false)}
        title="Broadcast emergency code"
        description="Dispatch radio alerts to facility stations and on-duty leads"
        size="md"
        color="danger"
        footer={
          <div className="flex items-center justify-end gap-2.5 w-full">
            <Button variant="glass" color="secondary" size="sm" rounded="full" onClick={() => setShowBroadcastModal(false)}>
              Dismiss
            </Button>
            <Button
              variant="solid"
              color="danger"
              size="sm"
              rounded="full"
              leftIcon={<Radio size={14} strokeWidth={1.5} />}
              onClick={handleSendBroadcast}
            >
              Broadcast alert
            </Button>
          </div>
        }
      >
        <div className="space-y-3.5 text-xs">
          <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-400 flex items-start gap-2.5">
            <ShieldAlert size={16} strokeWidth={1.5} className="shrink-0 mt-0.5" />
            <div>
              <span className="font-medium block">Hospital radio frequency broadcast</span>
              <p className="opacity-85 text-xs mt-0.5">
                Transmitting this code overrides overhead chimes and alerts active physician badges.
              </p>
            </div>
          </div>

          <Input
            id="broadcast-code"
            label="Emergency code protocol"
            type="select"
            variant="glass"
            color="rose"
            size="sm"
            value={broadcastCode}
            onChange={(e) => setBroadcastCode(e.target.value)}
            options={[
              { value: 'Code Blue (Cardiac Arrest)', label: 'Code Blue (Cardiac / Respiratory Arrest)' },
              { value: 'Code Red (Fire / Evac)', label: 'Code Red (Smoke / Fire Protocol)' },
              { value: 'Code Trauma (Mass Casualty)', label: 'Code Trauma (Level 1 Inbound)' },
              { value: 'Code Stroke (Hyperacute TPA)', label: 'Code Stroke (Neurovascular Assessment)' },
              { value: 'Code Sepsis (Rapid Response)', label: 'Code Sepsis (Rapid Protocol)' },
            ]}
          />

          <Input
            id="broadcast-zone"
            label="Target broadcast zone"
            type="select"
            variant="glass"
            color="rose"
            size="sm"
            value={broadcastDept}
            onChange={(e) => setBroadcastDept(e.target.value)}
            options={[
              'All Critical Care Facilities',
              'Emergency Department & Trauma Bays',
              'Intensive Care Unit (ICU / CCU)',
              'Operating Rooms & Surgical Suites',
              'Step-Down & Inpatient Wards',
            ]}
          />

          <Input
            id="broadcast-notes"
            label="Dispatch instructions"
            type="textarea"
            rows={2}
            variant="glass"
            color="rose"
            size="sm"
            placeholder="Enter instructions for on-call teams"
            value={broadcastNotes}
            onChange={(e) => setBroadcastNotes(e.target.value)}
          />
        </div>
      </Modal>

      {/* ─── Modal 3: Bedside Telemetry Diagnostics Modal ─── */}
      <Modal
        variant="glass"
        open={Boolean(selectedTelemetryModal)}
        onClose={() => setSelectedTelemetryModal(null)}
        title={
          selectedTelemetryModal
            ? `Bedside telemetry · ${selectedTelemetryModal.name} (${selectedTelemetryModal.id})`
            : 'Bedside telemetry'
        }
        description={
          selectedTelemetryModal
            ? `Continuous biometric waveform · ${selectedTelemetryModal.bed}`
            : ''
        }
        size="lg"
        color="primary"
        footer={
          <div className="flex items-center justify-end gap-2.5 w-full">
            <Button variant="glass" color="secondary" size="sm" rounded="full" onClick={() => setSelectedTelemetryModal(null)}>
              Close
            </Button>
            <Button
              variant="solid"
              intent="primary"
              size="sm"
              rounded="full"
              onClick={() => {
                toast.success(`Telemetry logged to EHR for ${selectedTelemetryModal?.name}`);
                setSelectedTelemetryModal(null);
              }}
            >
              Sync to EHR
            </Button>
          </div>
        }
      >
        {selectedTelemetryModal && (
          <div className="space-y-4 text-xs">
            <div className={cx('p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3', innerTileClass)}>
              <div>
                <span className="font-medium text-sm text-stone-900 dark:text-stone-100">
                  {selectedTelemetryModal.name}
                </span>
                <p className="text-xs mt-0.5 text-stone-600 dark:text-stone-300">
                  {selectedTelemetryModal.age}y · {selectedTelemetryModal.gender} · {selectedTelemetryModal.bed} · {selectedTelemetryModal.diagnosis}
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 self-start sm:self-auto shrink-0">
                {selectedTelemetryModal.ecgCondition}
              </span>
            </div>

            <div className="rounded-xl bg-stone-950 p-4 border border-stone-800 text-emerald-400">
              <div className="flex items-center justify-between font-mono text-xs mb-2">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Lead II continuous ECG · 25mm/s</span>
                </span>
                <span className="font-medium tabular-nums">{selectedTelemetryModal.hr} BPM</span>
              </div>
              <div className="relative w-full h-24 overflow-hidden flex items-center">
                <EcgWaveform />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Heart rate', val: `${selectedTelemetryModal.hr} bpm`, note: 'Sinus rhythm' },
                { label: 'NIBP', val: selectedTelemetryModal.bp, note: 'MAP 90 mmHg' },
                { label: 'Pulse SpO2', val: `${selectedTelemetryModal.spo2}%`, note: 'Adequate' },
                { label: 'Temperature', val: `${selectedTelemetryModal.temp}°F`, note: 'Oral probe' },
              ].map((stat) => (
                <div key={stat.label} className={cx('p-3 text-center', innerTileClass)}>
                  <span className="text-xs block text-stone-500 dark:text-stone-400">{stat.label}</span>
                  <span className="text-lg font-medium tabular-nums block mt-0.5 text-stone-900 dark:text-stone-100">
                    {stat.val}
                  </span>
                  <span className="text-xs block mt-0.5 text-stone-500 dark:text-stone-400">{stat.note}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Overview;
