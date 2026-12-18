import { useState, useMemo } from 'react';
import {
  Home,
  AlertTriangle,
  Volume2,
  VolumeX,
  Sliders,
  Activity,
  Heart,
  ShieldCheck,
  Radio,
} from 'lucide-react';
import Card from '../components/ui/card';
import Badges from '../components/ui/badges';
import Breadcrumb from '../components/ui/breadcrumbs';
import Modal from '../components/ui/modals';
import Button from '../components/ui/buttons';
import Input from '../components/ui/input';
import { toast } from '../context/toast-context';
import vitalsData from '../mockdata/vitals.json';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../lib/ui-helpers';

const { bedsTelemetry: initialBedsTelemetry } = vitalsData;

const UNIT_TABS = [
  'All Units',
  'ICU (Critical Care)',
  'Cardiac Care Unit (CCU)',
  'Emergency Trauma',
  'Post-Op Recovery',
];

const VitalsPage = () => {
  const [bedsList, setBedsList] = useState(initialBedsTelemetry);
  const [alarmSilenced, setAlarmSilenced] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState('All Units');
  const [acknowledgedAlert, setAcknowledgedAlert] = useState(false);
  const [showThresholdsModal, setShowThresholdsModal] = useState(false);

  const [thresholds, setThresholds] = useState({
    hrHigh: 120,
    hrLow: 50,
    bpSystolicHigh: 160,
    bpSystolicLow: 90,
    spo2Floor: 92,
    rrHigh: 28,
  });

  const handleToggleAlarmAudio = () => {
    const nextState = !alarmSilenced;
    setAlarmSilenced(nextState);
    if (nextState) {
      toast.warning('Audible telemetry bed alarms temporarily muted for 3 minutes.', {
        title: 'Audible alarms muted',
      });
    } else {
      toast.info('Audible telemetry bed alarms restored to full alert volume.', {
        title: 'Audible alarms active',
      });
    }
  };

  const handleAcknowledgeAlert = () => {
    setAcknowledgedAlert(true);
    setBedsList((prev) =>
      prev.map((bed) =>
        bed.bed === 'ICU-Bed 02'
          ? { ...bed, alarm: false, status: 'Response Dispatched' }
          : bed
      )
    );
    toast.success('Bed ICU-02 critical event acknowledged. Medical Response Team dispatched to bedside.', {
      title: 'Alert acknowledged & dispatched',
    });
  };

  const handleSaveThresholds = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setShowThresholdsModal(false);
    toast.success('Bedside telemetry alarm thresholds calibrated across monitoring network.', {
      title: 'Alarm thresholds updated',
    });
  };

  const filteredBeds = useMemo(() => {
    if (selectedUnit === 'All Units') return bedsList;
    return bedsList.filter((bed) => bed.unit === selectedUnit);
  }, [bedsList, selectedUnit]);

  const activeAlarmsCount = useMemo(
    () => bedsList.filter((b) => b.alarm).length,
    [bedsList]
  );

  const telemetrySummary = useMemo(() => {
    const count = bedsList.length || 1;
    const avgHr = Math.round(bedsList.reduce((acc, b) => acc + Number(b.hr || 0), 0) / count);
    const stableCount = bedsList.filter((b) => !b.alarm).length;
    return {
      monitors: bedsList.length,
      alarms: activeAlarmsCount,
      avgHr,
      stableCount,
    };
  }, [bedsList, activeAlarmsCount]);

  const summaryCards = [
    {
      label: 'Active monitors',
      value: `${telemetrySummary.monitors} Beds`,
      sub: 'Live telemetry links',
      subClass: 'text-primary',
      icon: Radio,
      iconTone: 'bg-primary/10 text-primary border-primary/20',
    },
    {
      label: 'Critical alarms',
      value: `${telemetrySummary.alarms} Active`,
      sub: telemetrySummary.alarms > 0 ? 'Requires bedside check' : 'All thresholds clear',
      subClass: telemetrySummary.alarms > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400',
      icon: AlertTriangle,
      iconTone:
        telemetrySummary.alarms > 0
          ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
          : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    },
    {
      label: 'Mean heart rate',
      value: `${telemetrySummary.avgHr} bpm`,
      sub: `Limit ${thresholds.hrLow}–${thresholds.hrHigh} bpm`,
      subClass: ORGANIC_SURFACES.textMuted,
      icon: Heart,
      iconTone: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    },
    {
      label: 'Nominal streams',
      value: `${telemetrySummary.stableCount}/${telemetrySummary.monitors}`,
      sub: `SpO2 floor ${thresholds.spo2Floor}%`,
      subClass: 'text-emerald-600 dark:text-emerald-400',
      icon: ShieldCheck,
      iconTone: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    },
  ];

  return (
    <div className="px-4 sm:px-5 lg:px-6 pt-4 sm:pt-5 pb-6 space-y-5 max-w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className={cx('text-xl sm:text-2xl font-semibold tracking-tight', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
              Vitals &amp; telemetry surveillance
            </h1>
            <Badges variant="soft" color="success" rounded="pill" size="sm">
              {bedsList.length} Monitors active
            </Badges>
          </div>
          <p className={cx('mt-1 text-xs sm:text-sm', ORGANIC_SURFACES.textSecondary)}>
            Continuous bedside biometric telemetry, rhythm strips, and threshold breach surveillance
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto shrink-0">
          <Button
            variant={alarmSilenced ? 'soft' : 'glass'}
            color={alarmSilenced ? 'warning' : 'primary'}
            size="sm"
            rounded="full"
            leftIcon={alarmSilenced ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            onClick={handleToggleAlarmAudio}
            className="flex-1 sm:flex-initial"
          >
            {alarmSilenced ? 'Alarms muted (3m)' : 'Audio alarms on'}
          </Button>
          <Button
            color="primary"
            size="sm"
            rounded="full"
            leftIcon={<Sliders className="w-3.5 h-3.5" />}
            onClick={() => setShowThresholdsModal(true)}
            className="flex-1 sm:flex-initial"
          >
            Alarm thresholds
          </Button>
        </div>
      </div>

      <Breadcrumb
        items={[
          { label: 'Home', href: '/', icon: <Home className="w-3.5 h-3.5" /> },
          { label: 'Hospital Operations' },
          { label: 'Vitals & Telemetry' },
        ]}
      />

      {/* Critical Alert Strip */}
      {!acknowledgedAlert && activeAlarmsCount > 0 && (
        <Card
          padding="p-4"
          className="border-rose-500/35 bg-rose-500/10 dark:bg-rose-500/10"
          innerClassName="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-semibold text-rose-700 dark:text-rose-300 block truncate">
                Bed ICU-02: Acute tachycardia &amp; SpO2 desaturation threshold breached
              </span>
              <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textSecondary)}>
                Patient Marcus Vance (P-10492) · HR reached 112 bpm (limit {thresholds.hrHigh}) · SpO2 dropped to 91% (floor {thresholds.spo2Floor}%).
              </p>
            </div>
          </div>
          <Button
            color="danger"
            size="sm"
            rounded="full"
            onClick={handleAcknowledgeAlert}
            className="w-full sm:w-auto shrink-0"
          >
            Acknowledge &amp; dispatch
          </Button>
        </Card>
      )}

      {/* Telemetry Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((item) => {
          const IconComponent = item.icon;
          return (
            <Card key={item.label} padding="p-4" innerClassName="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className={cx('text-xs font-medium block truncate', ORGANIC_SURFACES.textMuted)}>
                  {item.label}
                </span>
                <div className={cx('text-lg sm:text-xl font-semibold mt-0.5 tabular-nums truncate', FONT_MONO, ORGANIC_SURFACES.textPrimary)}>
                  {item.value}
                </div>
                <span className={cx('text-xs font-medium block truncate', item.subClass)}>
                  {item.sub}
                </span>
              </div>
              <div className={cx('w-10 h-10 rounded-full border flex items-center justify-center shrink-0', item.iconTone)}>
                <IconComponent className="w-4 h-4" strokeWidth={1.75} />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Unit Filter Pill Bar */}
      <Card padding="p-3" innerClassName="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
        {UNIT_TABS.map((unit) => {
          const active = selectedUnit === unit;
          return (
            <button
              key={unit}
              type="button"
              onClick={() => setSelectedUnit(unit)}
              className={cx(
                'px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition duration-150 border',
                active
                  ? 'bg-primary text-white border-primary shadow-sm'
                  : cx(
                      'bg-white/40 dark:bg-white/5 hover:bg-white/70 dark:hover:bg-white/10',
                      ORGANIC_SURFACES.hairline,
                      ORGANIC_SURFACES.textSecondary
                    )
              )}
            >
              {unit}
            </button>
          );
        })}
      </Card>

      {/* Bedside Telemetry Monitors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredBeds.map((bed) => (
          <Card
            key={bed.id}
            hover
            padding="p-4 sm:p-5"
            className={cx(bed.alarm && 'ring-2 ring-rose-500/40')}
            innerClassName="flex flex-col justify-between gap-3.5 h-full"
          >
            <div className="space-y-3">
              {/* Monitor Header */}
              <div className={cx('flex items-center justify-between pb-3 border-b gap-2', ORGANIC_SURFACES.hairline)}>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={cx('text-sm font-semibold truncate', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
                      {bed.bed}
                    </span>
                    <span className={cx('text-xs tabular-nums', FONT_MONO, ORGANIC_SURFACES.textMuted)}>
                      {bed.id}
                    </span>
                  </div>
                  <span className={cx('text-xs truncate block', ORGANIC_SURFACES.textSecondary)}>
                    {bed.patient} ({bed.age}y) · {bed.unit}
                  </span>
                </div>
                <Badges
                  variant={bed.alarm ? 'solid' : 'soft'}
                  rounded="pill"
                  size="sm"
                  color={bed.alarm ? 'danger' : 'success'}
                >
                  {bed.status}
                </Badges>
              </div>

              {/* Rhythm & Waveform Strip */}
              <div className="px-3 py-2.5 rounded-2xl bg-stone-900 dark:bg-stone-950 border border-stone-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <Activity
                    className={cx(
                      'w-4 h-4 shrink-0',
                      bed.alarm ? 'text-rose-400' : 'text-emerald-400'
                    )}
                  />
                  <span className="text-xs text-stone-300 truncate">{bed.rhythm}</span>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <svg
                    viewBox="0 0 64 20"
                    className={cx(
                      'w-14 h-5 stroke-current fill-none',
                      bed.alarm ? 'text-rose-400' : 'text-emerald-400'
                    )}
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="0,12 12,12 16,6 20,16 24,2 28,17 32,12 46,12 50,8 54,12 64,12" />
                  </svg>
                  <span
                    className={cx(
                      'text-xs font-semibold tabular-nums',
                      FONT_MONO,
                      bed.alarm ? 'text-rose-400' : 'text-emerald-400'
                    )}
                  >
                    {bed.hr} BPM
                  </span>
                </div>
              </div>

              {/* Biometric Grid */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className={cx('p-2.5 rounded-2xl border min-w-0', ORGANIC_SURFACES.raised)}>
                  <span className={cx('text-xs font-medium block truncate', ORGANIC_SURFACES.textMuted)}>
                    Heart rate
                  </span>
                  <span
                    className={cx(
                      'text-base sm:text-lg font-semibold tabular-nums truncate block mt-0.5',
                      FONT_MONO,
                      bed.hrStatus === 'high' ? 'text-rose-600 dark:text-rose-400' : ORGANIC_SURFACES.textPrimary
                    )}
                  >
                    {bed.hr}
                  </span>
                  <span className={cx('text-xs block truncate', ORGANIC_SURFACES.textMuted)}>bpm</span>
                </div>

                <div className={cx('p-2.5 rounded-2xl border min-w-0', ORGANIC_SURFACES.raised)}>
                  <span className={cx('text-xs font-medium block truncate', ORGANIC_SURFACES.textMuted)}>
                    Blood press.
                  </span>
                  <span
                    className={cx(
                      'text-base sm:text-lg font-semibold tabular-nums truncate block mt-0.5',
                      FONT_MONO,
                      bed.bpStatus === 'high' ? 'text-amber-600 dark:text-amber-400' : ORGANIC_SURFACES.textPrimary
                    )}
                  >
                    {bed.bp}
                  </span>
                  <span className={cx('text-xs block truncate', ORGANIC_SURFACES.textMuted)}>mmHg</span>
                </div>

                <div className={cx('p-2.5 rounded-2xl border min-w-0', ORGANIC_SURFACES.raised)}>
                  <span className={cx('text-xs font-medium block truncate', ORGANIC_SURFACES.textMuted)}>
                    Pulse SpO2
                  </span>
                  <span
                    className={cx(
                      'text-base sm:text-lg font-semibold tabular-nums truncate block mt-0.5',
                      FONT_MONO,
                      bed.spo2Status === 'warning'
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-cyan-600 dark:text-cyan-400'
                    )}
                  >
                    {bed.spo2}%
                  </span>
                  <span className={cx('text-xs block truncate', ORGANIC_SURFACES.textMuted)}>O2 sat</span>
                </div>
              </div>
            </div>

            {/* Footer Metadata */}
            <div className={cx('flex items-center justify-between text-xs pt-2.5 border-t gap-2', ORGANIC_SURFACES.hairline)}>
              <span className={cx('truncate', ORGANIC_SURFACES.textSecondary)} title={bed.condition}>
                {bed.condition}
              </span>
              <span className={cx('tabular-nums shrink-0', FONT_MONO, ORGANIC_SURFACES.textMuted)}>
                RR {bed.rr}/m · {bed.temp}
              </span>
            </div>
          </Card>
        ))}
      </div>

      {/* Alarm Thresholds Configuration Modal */}
      <Modal
        open={showThresholdsModal}
        onClose={() => setShowThresholdsModal(false)}
        title="Telemetry biometric alarm thresholds"
        description="Set upper and lower physiological boundaries for automated bedside alert triggers."
        size="md"
        color="primary"
        variant="glass"
        primaryAction={{
          label: 'Save thresholds',
          onClick: handleSaveThresholds,
        }}
        secondaryAction={{
          label: 'Cancel',
          variant: 'outline',
          onClick: () => setShowThresholdsModal(false),
        }}
      >
        <form onSubmit={handleSaveThresholds} className="space-y-4 pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Heart rate high limit (bpm)"
              type="number"
              size="sm"
              variant="outline"
              value={thresholds.hrHigh}
              onChange={(e) => setThresholds((prev) => ({ ...prev, hrHigh: Number(e.target.value) }))}
            />
            <Input
              label="Heart rate low limit (bpm)"
              type="number"
              size="sm"
              variant="outline"
              value={thresholds.hrLow}
              onChange={(e) => setThresholds((prev) => ({ ...prev, hrLow: Number(e.target.value) }))}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Systolic BP upper (mmHg)"
              type="number"
              size="sm"
              variant="outline"
              value={thresholds.bpSystolicHigh}
              onChange={(e) => setThresholds((prev) => ({ ...prev, bpSystolicHigh: Number(e.target.value) }))}
            />
            <Input
              label="Systolic BP lower (mmHg)"
              type="number"
              size="sm"
              variant="outline"
              value={thresholds.bpSystolicLow}
              onChange={(e) => setThresholds((prev) => ({ ...prev, bpSystolicLow: Number(e.target.value) }))}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Pulse oximetry SpO2 floor (%)"
              type="number"
              size="sm"
              variant="outline"
              value={thresholds.spo2Floor}
              onChange={(e) => setThresholds((prev) => ({ ...prev, spo2Floor: Number(e.target.value) }))}
            />
            <Input
              label="Respiratory rate high (/min)"
              type="number"
              size="sm"
              variant="outline"
              value={thresholds.rrHigh}
              onChange={(e) => setThresholds((prev) => ({ ...prev, rrHigh: Number(e.target.value) }))}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default VitalsPage;
