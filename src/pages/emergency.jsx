import { useState, useMemo } from 'react';
import {
  Home,
  Plus,
  Activity,
  AlertTriangle,
  Clock,
  CheckCircle2,
  MapPin,
  Phone,
  Radio,
  Heart,
  Shield,
  TrendingUp,
} from 'lucide-react';
import Card from '../components/ui/card';
import Badges from '../components/ui/badges';
import Breadcrumb from '../components/ui/breadcrumbs';
import Modal from '../components/ui/modals';
import Button from '../components/ui/buttons';
import Input from '../components/ui/input';
import { toast } from '../context/toast-context';
import emergencyConfig from '../mockdata/emergency.json';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../lib/ui-helpers';

const { traumaBays: initialTraumaBays, inboundAmbulances, triageFilters } = emergencyConfig;

const EmergencyPage = () => {
  const [baysList, setBaysList] = useState(initialTraumaBays);
  const [ambulancesList] = useState(inboundAmbulances);
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All Acuity');
  const [showIntakeModal, setShowIntakeModal] = useState(false);
  const [selectedChartBay, setSelectedChartBay] = useState(null);
  const [intakeData, setIntakeData] = useState({
    patient: '',
    ageGender: '48y / Male',
    complaint: '',
    bayCode: 'TRAUMA-03',
    acuity: 'Level 1 · Resus',
    doctor: 'Dr. Arthur Pendelton',
    hr: 112,
    bp: '140/90',
    spo2: '92%',
    gcs: '14/15',
  });

  const handleBroadcast = () => {
    toast.error('CODE RED / TRAUMA ALERT broadcasted to all attending physicians and surgical teams.', {
      title: 'Emergency radio broadcast',
    });
  };

  const handleRadioAmbulance = (unit) => {
    toast.info(`Patching live radio channel to ${unit.unit} (${unit.paramedicContact}).`, {
      title: 'Ambulance dispatch radio',
    });
  };

  const handleTriageSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!intakeData.patient.trim() || !intakeData.complaint.trim()) {
      toast.error('Please specify patient name and primary clinical complaint.');
      return;
    }

    const newId = `ER-${Math.floor(4110 + Math.random() * 800)}`;
    const acuityColorMap = {
      'Level 1 · Resus': 'danger',
      'Level 2 · Emergent': 'warning',
      'Level 3 · Urgent': 'info',
    };

    setBaysList((prev) =>
      prev.map((bay) => {
        if (bay.code === intakeData.bayCode) {
          return {
            ...bay,
            status: 'Occupied',
            patient: intakeData.patient.trim(),
            id: newId,
            ageGender: intakeData.ageGender || '45y / Unspecified',
            complaint: intakeData.complaint.trim(),
            acuity: intakeData.acuity,
            acuityColor: acuityColorMap[intakeData.acuity] || 'danger',
            leadDoctor: intakeData.doctor || 'Dr. Arthur Pendelton',
            vitals: {
              hr: Number(intakeData.hr) || 110,
              bp: intakeData.bp || '130/85',
              spo2: intakeData.spo2 || '94%',
              gcs: intakeData.gcs || '14/15',
            },
            team: 'Trauma Resus Team (Active)',
            admittedAt: 'Just now',
          };
        }
        return bay;
      })
    );

    setShowIntakeModal(false);
    toast.success(
      `Patient ${intakeData.patient} admitted to ${intakeData.bayCode} (${newId}). Trauma team notified.`,
      { title: 'Triage intake confirmed' }
    );
  };

  const handleTransferToOr = (bay) => {
    setBaysList((prev) =>
      prev.map((b) =>
        b.code === bay.code
          ? {
              ...b,
              status: 'Available',
              patient: null,
              id: null,
              ageGender: null,
              complaint: 'Turnover in progress · Ready for inbound',
              acuity: 'Ready',
              acuityColor: 'success',
              vitals: null,
              admittedAt: null,
            }
          : b
      )
    );
    setSelectedChartBay(null);
    toast.success(`${bay.patient} transferred from ${bay.code} to Emergency OR Suite 1.`, {
      title: 'Patient transferred to surgery',
    });
  };

  const filteredBays = useMemo(() => {
    const q = search.toLowerCase();
    return baysList.filter((bay) => {
      const matchSearch =
        bay.name.toLowerCase().includes(q) ||
        bay.code.toLowerCase().includes(q) ||
        (bay.patient && bay.patient.toLowerCase().includes(q)) ||
        (bay.complaint && bay.complaint.toLowerCase().includes(q)) ||
        bay.leadDoctor.toLowerCase().includes(q);

      const matchFilter =
        selectedFilter === 'All Acuity' ||
        (selectedFilter === 'Available Bays' && bay.status === 'Available') ||
        (selectedFilter === 'Level 1 · Resus' && bay.acuity.includes('Level 1')) ||
        (selectedFilter === 'Level 2 · Emergent' && bay.acuity.includes('Level 2'));

      return matchSearch && matchFilter;
    });
  }, [baysList, search, selectedFilter]);

  const kpiData = useMemo(() => {
    const totalBays = baysList.length;
    const occupiedBays = baysList.filter((b) => b.status === 'Occupied').length;
    const availableBays = totalBays - occupiedBays;
    const inboundUnits = ambulancesList.length;
    return { totalBays, occupiedBays, availableBays, inboundUnits };
  }, [baysList, ambulancesList]);

  const availableBaysList = useMemo(
    () => baysList.filter((b) => b.status === 'Available'),
    [baysList]
  );

  const kpiCards = [
    {
      label: 'Critical resus bays',
      value: `${kpiData.occupiedBays} of ${kpiData.totalBays} active`,
      sub: `${kpiData.availableBays} ready for inbound`,
      subClass: 'text-rose-600 dark:text-rose-400',
      icon: AlertTriangle,
      box: 'bg-rose-500/15 border-rose-500/25 text-rose-700 dark:text-rose-300',
    },
    {
      label: 'Door-to-doctor time',
      value: '8.6 mins',
      sub: 'Target < 15m',
      subClass: 'text-emerald-600 dark:text-emerald-400',
      icon: Clock,
      box: 'bg-emerald-500/15 border-emerald-500/25 text-emerald-700 dark:text-emerald-300',
    },
    {
      label: 'Inbound ambulances',
      value: `${kpiData.inboundUnits} transit units`,
      sub: '1 air evac flight inbound',
      subClass: 'text-cyan-600 dark:text-cyan-400',
      icon: Activity,
      box: 'bg-cyan-500/15 border-cyan-500/25 text-cyan-700 dark:text-cyan-300',
    },
    {
      label: 'ER waiting census',
      value: '18 patients',
      sub: 'All triaged & categorized',
      subClass: 'text-primary-700 dark:text-primary-300',
      icon: CheckCircle2,
      box: 'bg-primary/15 border-primary/25 text-primary-700 dark:text-primary-300',
    },
  ];

  return (
    <div className="px-4 sm:px-5 lg:px-6 pt-4 sm:pt-5 pb-6 space-y-5 max-w-full">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1
              className={cx(
                FONT_DISPLAY,
                'text-2xl sm:text-3xl font-medium tracking-tight leading-tight',
                ORGANIC_SURFACES.textPrimary
              )}
            >
              Emergency &amp; triage command
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-500/15 border border-rose-500/30 text-rose-700 dark:text-rose-300">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" aria-hidden="true" />
              Live telemetry
            </span>
          </div>
          <p className={cx('mt-1 text-sm', ORGANIC_SURFACES.textMuted)}>
            Trauma resuscitation bay telemetry, ambulance dispatch coordination, and triage intake
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            variant="glass"
            color="danger"
            size="sm"
            rounded="full"
            leftIcon={<Radio size={15} strokeWidth={1.5} />}
            onClick={handleBroadcast}
          >
            Emergency broadcast
          </Button>
          <Button
            variant="solid"
            intent="primary"
            size="sm"
            rounded="full"
            leftIcon={<Plus size={15} strokeWidth={1.75} />}
            onClick={() => {
              const firstAvail = availableBaysList[0]?.code || 'TRAUMA-03';
              setIntakeData((prev) => ({ ...prev, bayCode: firstAvail }));
              setShowIntakeModal(true);
            }}
          >
            Triage intake
          </Button>
        </div>
      </div>

      <Breadcrumb
        items={[
          { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
          { label: 'Hospital operations' },
          { label: 'Emergency & triage' },
        ]}
      />

      {/* KPI Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {kpiCards.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} padding="p-4" innerClassName="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className={cx('text-xs font-medium block truncate', ORGANIC_SURFACES.textMuted)}>
                  {item.label}
                </span>
                <div className={cx('text-xl font-medium tracking-tight tabular-nums mt-0.5 truncate', ORGANIC_SURFACES.textPrimary)}>
                  {item.value}
                </div>
                <span className={cx('text-xs font-medium block truncate mt-0.5', item.subClass)}>
                  {item.sub}
                </span>
              </div>
              <div className={cx('w-10 h-10 rounded-xl border flex items-center justify-center shrink-0', item.box)}>
                <Icon size={18} strokeWidth={1.5} />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Command Split Workspace: Bays Workspace (8 cols) + Live Dispatch Rail (4 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: Resuscitation Bays Control & Grid */}
        <div className="xl:col-span-8 space-y-4">
          {/* Unified Bay Search & Acuity Toolbar */}
          <Card padding="p-3.5 sm:p-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="w-full lg:w-72 shrink-0">
                <Input
                  type="search"
                  size="sm"
                  clearable
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search bays, patient, complaint..."
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
                {triageFilters.map((flt) => (
                  <button
                    key={flt}
                    type="button"
                    onClick={() => setSelectedFilter(flt)}
                    className={cx(
                      'px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap shrink-0 transition duration-150 cursor-pointer',
                      selectedFilter === flt
                        ? 'bg-primary text-white border-primary shadow-sm shadow-primary/30'
                        : 'bg-white/45 dark:bg-white/5 border-white/70 dark:border-white/15 text-stone-600 dark:text-stone-300 hover:bg-white/75 dark:hover:bg-white/10'
                    )}
                  >
                    {flt}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {/* Resuscitation & Trauma Bays Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {filteredBays.map((bay) => {
              const isOccupied = bay.status === 'Occupied';

              return (
                <Card
                  key={bay.code}
                  padding="p-4 sm:p-5"
                  className={cx(
                    'h-full',
                    isOccupied ? 'border-rose-500/25' : 'border-emerald-500/25'
                  )}
                  innerClassName="flex flex-col justify-between gap-3.5 h-full"
                >
                  <div className="space-y-3">
                    {/* Bay Header */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <span className={cx(FONT_MONO, 'font-medium text-xs', ORGANIC_SURFACES.textPrimary)}>
                          {bay.code}
                        </span>
                        <Badges color={bay.acuityColor} variant="soft" size="sm" rounded="pill" className="shrink-0">
                          {bay.acuity}
                        </Badges>
                      </div>
                      {isOccupied && (
                        <span className={cx(FONT_MONO, 'text-xs shrink-0', ORGANIC_SURFACES.textMuted)}>
                          {bay.admittedAt}
                        </span>
                      )}
                    </div>

                    <h3 className={cx('text-sm font-medium truncate', ORGANIC_SURFACES.textPrimary)} title={bay.name}>
                      {bay.name}
                    </h3>

                    {isOccupied ? (
                      <div className="space-y-2.5">
                        <div className="text-xs">
                          <span className={cx('font-medium truncate', ORGANIC_SURFACES.textPrimary)}>
                            {bay.patient}
                          </span>
                          <span className={cx(FONT_MONO, 'ms-1.5', ORGANIC_SURFACES.textMuted)}>
                            {bay.id} · {bay.ageGender}
                          </span>
                        </div>

                        <p className="text-xs font-medium text-rose-600 dark:text-rose-400 truncate" title={bay.complaint}>
                          {bay.complaint}
                        </p>

                        {/* Vitals Bar */}
                        {bay.vitals && (
                          <div
                            className={cx(
                              'grid grid-cols-4 gap-1.5 p-2.5 rounded-xl border text-center text-xs',
                              ORGANIC_SURFACES.raised,
                              ORGANIC_SURFACES.hairline
                            )}
                          >
                            <div className="min-w-0">
                              <span className={cx('block text-xs truncate', ORGANIC_SURFACES.textMuted)}>HR</span>
                              <span className={cx(FONT_MONO, 'font-medium text-rose-600 dark:text-rose-400 block tabular-nums truncate')}>
                                {bay.vitals.hr}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <span className={cx('block text-xs truncate', ORGANIC_SURFACES.textMuted)}>BP</span>
                              <span className={cx(FONT_MONO, 'font-medium block tabular-nums truncate', ORGANIC_SURFACES.textPrimary)}>
                                {bay.vitals.bp}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <span className={cx('block text-xs truncate', ORGANIC_SURFACES.textMuted)}>SpO2</span>
                              <span className={cx(FONT_MONO, 'font-medium text-cyan-600 dark:text-cyan-400 block tabular-nums truncate')}>
                                {bay.vitals.spo2}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <span className={cx('block text-xs truncate', ORGANIC_SURFACES.textMuted)}>GCS</span>
                              <span className={cx(FONT_MONO, 'font-medium block tabular-nums truncate', ORGANIC_SURFACES.textPrimary)}>
                                {bay.vitals.gcs}
                              </span>
                            </div>
                          </div>
                        )}

                        <div className={cx('text-xs pt-0.5 truncate', ORGANIC_SURFACES.textMuted)}>
                          Lead: <span className={cx('font-medium', ORGANIC_SURFACES.textSecondary)}>{bay.leadDoctor}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="py-5 text-center space-y-1.5">
                        <div className="inline-flex items-center justify-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium text-xs">
                          <CheckCircle2 size={15} strokeWidth={1.75} />
                          <span>Clean &amp; ready</span>
                        </div>
                        <p className={cx('text-xs', ORGANIC_SURFACES.textMuted)}>{bay.complaint}</p>
                      </div>
                    )}
                  </div>

                  {/* Bay Card Footer */}
                  <div className={cx('pt-3 border-t flex items-center justify-between text-xs gap-2', ORGANIC_SURFACES.hairline)}>
                    <span className={cx('truncate max-w-44 sm:max-w-xs', ORGANIC_SURFACES.textMuted)}>{bay.team}</span>
                    {isOccupied ? (
                      <Button
                        variant="soft"
                        color="primary"
                        size="xs"
                        rounded="full"
                        onClick={() => setSelectedChartBay(bay)}
                      >
                        Resus chart
                      </Button>
                    ) : (
                      <Button
                        variant="glass"
                        color="primary"
                        size="xs"
                        rounded="full"
                        onClick={() => {
                          setIntakeData((prev) => ({ ...prev, bayCode: bay.code }));
                          setShowIntakeModal(true);
                        }}
                      >
                        Assign inbound
                      </Button>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>

          {filteredBays.length === 0 && (
            <Card padding="p-10" className={cx('text-center text-sm', ORGANIC_SURFACES.textMuted)}>
              No resuscitation or trauma bays match your search or filter selection.
            </Card>
          )}
        </div>

        {/* Right: Inbound Dispatch & Live Transit Rail */}
        <div className="xl:col-span-4 space-y-4">
          <Card padding="p-4">
            <div className={cx('pb-3 mb-3.5 border-b flex items-center justify-between gap-2', ORGANIC_SURFACES.hairline)}>
              <div className="flex items-center gap-2 min-w-0">
                <Radio size={15} strokeWidth={1.5} className="text-rose-500 shrink-0" />
                <h2 className={cx('text-sm font-medium truncate', ORGANIC_SURFACES.textPrimary)}>
                  Inbound transit feed
                </h2>
              </div>
              <Badges color="danger" variant="soft" size="sm" rounded="pill" className="shrink-0">
                <span className={FONT_MONO}>{ambulancesList.length} active</span>
              </Badges>
            </div>

            <div className="space-y-3">
              {ambulancesList.map((unit, idx) => (
                <div
                  key={idx}
                  className={cx(
                    'p-3.5 rounded-2xl border space-y-2.5 backdrop-blur-md',
                    ORGANIC_SURFACES.raised,
                    unit.etaUrgent ? 'border-rose-500/35' : ORGANIC_SURFACES.hairline
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={cx('font-medium text-xs flex items-center gap-1.5 truncate', ORGANIC_SURFACES.textPrimary)}>
                      <MapPin size={14} strokeWidth={1.5} className="text-rose-500 shrink-0" />
                      <span className="truncate">{unit.unit}</span>
                    </span>
                    <Badges
                      color={unit.etaUrgent ? 'danger' : 'secondary'}
                      variant={unit.etaUrgent ? 'solid' : 'soft'}
                      size="sm"
                      rounded="pill"
                      className="shrink-0"
                    >
                      <span className={FONT_MONO}>ETA {unit.eta}</span>
                    </Badges>
                  </div>

                  <p className={cx('text-xs leading-relaxed', ORGANIC_SURFACES.textSecondary)}>
                    {unit.patientSnippet}
                  </p>

                  <div className={cx('text-xs space-y-1 pt-2 border-t', ORGANIC_SURFACES.hairline)}>
                    <div className="flex items-center justify-between gap-2">
                      <span className={ORGANIC_SURFACES.textMuted}>Vitals</span>
                      <span className={cx(FONT_MONO, 'font-medium tabular-nums truncate', ORGANIC_SURFACES.textPrimary)}>
                        {unit.vitals}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={ORGANIC_SURFACES.textMuted}>Assigned bay</span>
                      <span className="font-medium text-primary-700 dark:text-primary-300 truncate">
                        {unit.assignedBay}
                      </span>
                    </div>
                  </div>

                  <div className="pt-1 flex items-center justify-between gap-2 text-xs">
                    <span className={cx('truncate', ORGANIC_SURFACES.textMuted)}>{unit.paramedicContact}</span>
                    <Button
                      variant="glass"
                      color="primary"
                      size="xs"
                      rounded="full"
                      leftIcon={<Phone size={12} strokeWidth={1.5} />}
                      onClick={() => handleRadioAmbulance(unit)}
                    >
                      Radio
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card padding="p-4" className="bg-primary/10 border-primary/25">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className={cx('text-xs font-medium', ORGANIC_SURFACES.textPrimary)}>
                Trauma bay readiness
              </span>
              <span className={cx(FONT_MONO, 'text-xs font-medium text-primary-700 dark:text-primary-300 tabular-nums')}>
                {kpiData.availableBays}/{kpiData.totalBays} open
              </span>
            </div>
            <p className={cx('text-xs leading-relaxed mb-3', ORGANIC_SURFACES.textSecondary)}>
              Surgical Suite 01 and Blood Bank STAT courier stand ready for incoming Level 1 trauma admissions.
            </p>
            <Button
              block
              variant="solid"
              intent="primary"
              size="sm"
              rounded="full"
              leftIcon={<Plus size={14} strokeWidth={1.75} />}
              onClick={() => {
                const firstAvail = availableBaysList[0]?.code || 'TRAUMA-03';
                setIntakeData((prev) => ({ ...prev, bayCode: firstAvail }));
                setShowIntakeModal(true);
              }}
            >
              Pre-register inbound patient
            </Button>
          </Card>
        </div>
      </div>

      {/* Triage Intake Modal */}
      <Modal
        open={showIntakeModal}
        onClose={() => setShowIntakeModal(false)}
        title="Immediate emergency triage intake"
        description="Register an emergent patient and assign to a critical resuscitation bay."
        size="md"
        color="primary"
        primaryAction={{
          label: 'Confirm intake',
          onClick: handleTriageSubmit,
        }}
        secondaryAction={{
          label: 'Cancel',
          onClick: () => setShowIntakeModal(false),
        }}
      >
        <form onSubmit={handleTriageSubmit} className="space-y-3.5 pt-1">
          <Input
            label="Patient full name"
            required
            value={intakeData.patient}
            onChange={(e) => setIntakeData((prev) => ({ ...prev, patient: e.target.value }))}
            placeholder="e.g. Robert Gallagher"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Input
              label="Age / Gender"
              value={intakeData.ageGender}
              onChange={(e) => setIntakeData((prev) => ({ ...prev, ageGender: e.target.value }))}
              placeholder="e.g. 52y / Male"
            />
            <Input
              type="select"
              label="Allocated trauma bay"
              required
              value={intakeData.bayCode}
              onChange={(e) => setIntakeData((prev) => ({ ...prev, bayCode: e.target.value }))}
              options={baysList.map((b) => ({
                label: `${b.code} - ${b.name} (${b.status})`,
                value: b.code,
              }))}
            />
          </div>

          <Input
            label="Chief clinical complaint"
            required
            value={intakeData.complaint}
            onChange={(e) => setIntakeData((prev) => ({ ...prev, complaint: e.target.value }))}
            placeholder="e.g. Blunt chest trauma w/ paradoxical breathing"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Input
              type="select"
              label="Triage acuity priority"
              value={intakeData.acuity}
              onChange={(e) => setIntakeData((prev) => ({ ...prev, acuity: e.target.value }))}
              options={[
                { label: 'Level 1 · Resuscitation (STAT)', value: 'Level 1 · Resus' },
                { label: 'Level 2 · Emergent (< 15 mins)', value: 'Level 2 · Emergent' },
                { label: 'Level 3 · Urgent (< 30 mins)', value: 'Level 3 · Urgent' },
              ]}
            />
            <Input
              label="Lead attending physician"
              value={intakeData.doctor}
              onChange={(e) => setIntakeData((prev) => ({ ...prev, doctor: e.target.value }))}
              placeholder="e.g. Dr. Arthur Pendelton"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            <Input
              label="Heart rate"
              size="sm"
              type="text"
              value={intakeData.hr}
              onChange={(e) => setIntakeData((prev) => ({ ...prev, hr: e.target.value }))}
              inputClassName={cx(FONT_MONO, 'text-center')}
            />
            <Input
              label="Blood pressure"
              size="sm"
              value={intakeData.bp}
              onChange={(e) => setIntakeData((prev) => ({ ...prev, bp: e.target.value }))}
              inputClassName={cx(FONT_MONO, 'text-center')}
            />
            <Input
              label="SpO2"
              size="sm"
              value={intakeData.spo2}
              onChange={(e) => setIntakeData((prev) => ({ ...prev, spo2: e.target.value }))}
              inputClassName={cx(FONT_MONO, 'text-center')}
            />
            <Input
              label="GCS score"
              size="sm"
              value={intakeData.gcs}
              onChange={(e) => setIntakeData((prev) => ({ ...prev, gcs: e.target.value }))}
              inputClassName={cx(FONT_MONO, 'text-center')}
            />
          </div>
        </form>
      </Modal>

      {/* Full Resus Chart Telemetry Modal */}
      {selectedChartBay && (
        <Modal
          open={Boolean(selectedChartBay)}
          onClose={() => setSelectedChartBay(null)}
          title={`Trauma resuscitation chart · ${selectedChartBay.code}`}
          description={`Patient: ${selectedChartBay.patient} (${selectedChartBay.id}) · ${selectedChartBay.ageGender}`}
          size="lg"
          color="danger"
          primaryAction={{
            label: 'Close chart',
            onClick: () => setSelectedChartBay(null),
          }}
          secondaryAction={{
            label: 'Transfer to OR suite',
            onClick: () => handleTransferToOr(selectedChartBay),
          }}
        >
          <div className="space-y-4 text-xs pt-1">
            <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div>
                <span className="text-rose-600 dark:text-rose-400 font-medium block text-sm">
                  {selectedChartBay.complaint}
                </span>
                <p className={cx('mt-0.5', ORGANIC_SURFACES.textSecondary)}>
                  Attending: <strong>{selectedChartBay.leadDoctor}</strong> · Team: {selectedChartBay.team}
                </p>
              </div>
              <Badges color={selectedChartBay.acuityColor} variant="solid" size="md" rounded="pill" className="w-fit shrink-0">
                {selectedChartBay.acuity}
              </Badges>
            </div>

            {selectedChartBay.vitals && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className={cx('p-3 rounded-2xl border', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
                  <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-medium mb-1">
                    <Heart size={14} strokeWidth={1.5} />
                    <span>Heart rate</span>
                  </div>
                  <div className={cx(FONT_MONO, 'text-lg font-medium text-rose-600 dark:text-rose-400 tabular-nums')}>
                    {selectedChartBay.vitals.hr} bpm
                  </div>
                  <span className={cx('text-xs', ORGANIC_SURFACES.textMuted)}>Continuous ECG</span>
                </div>

                <div className={cx('p-3 rounded-2xl border', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
                  <div className="flex items-center gap-1.5 text-violet-600 dark:text-violet-400 font-medium mb-1">
                    <Activity size={14} strokeWidth={1.5} />
                    <span>Blood pressure</span>
                  </div>
                  <div className={cx(FONT_MONO, 'text-lg font-medium tabular-nums', ORGANIC_SURFACES.textPrimary)}>
                    {selectedChartBay.vitals.bp}
                  </div>
                  <span className={cx('text-xs', ORGANIC_SURFACES.textMuted)}>Arterial line</span>
                </div>

                <div className={cx('p-3 rounded-2xl border', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
                  <div className="flex items-center gap-1.5 text-cyan-600 dark:text-cyan-400 font-medium mb-1">
                    <TrendingUp size={14} strokeWidth={1.5} />
                    <span>Pulse SpO2</span>
                  </div>
                  <div className={cx(FONT_MONO, 'text-lg font-medium text-cyan-600 dark:text-cyan-400 tabular-nums')}>
                    {selectedChartBay.vitals.spo2}
                  </div>
                  <span className={cx('text-xs', ORGANIC_SURFACES.textMuted)}>High-flow O2</span>
                </div>

                <div className={cx('p-3 rounded-2xl border', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
                  <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-medium mb-1">
                    <Shield size={14} strokeWidth={1.5} />
                    <span>GCS score</span>
                  </div>
                  <div className={cx(FONT_MONO, 'text-lg font-medium tabular-nums', ORGANIC_SURFACES.textPrimary)}>
                    {selectedChartBay.vitals.gcs}
                  </div>
                  <span className={cx('text-xs', ORGANIC_SURFACES.textMuted)}>Neurological score</span>
                </div>
              </div>
            )}

            <div className={cx('p-3.5 rounded-2xl border text-xs space-y-1.5', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
              <span className={cx('font-medium block', ORGANIC_SURFACES.textPrimary)}>
                Immediate resuscitation protocol active
              </span>
              <ul className={cx('list-disc list-inside space-y-0.5', ORGANIC_SURFACES.textMuted)}>
                <li>Two 16-gauge peripheral IV lines established; rapid crystalloid infusion initiated.</li>
                <li>STAT Trauma Panel &amp; Type/Screen dispatched to blood bank for 2 units packed RBCs.</li>
                <li>Emergency surgical team on standby in Operating Suite 01.</li>
              </ul>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default EmergencyPage;
