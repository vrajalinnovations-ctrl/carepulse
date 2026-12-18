import { useState, useMemo } from 'react';
import {
  Home,
  Plus,
  Activity,
  CheckCircle2,
  Clock,
  AlertTriangle,
  RefreshCw,
  User,
  Heart,
  TrendingUp,
} from 'lucide-react';
import Card from '../components/ui/card';
import Progress from '../components/ui/progress-bars';
import Badges from '../components/ui/badges';
import Breadcrumb from '../components/ui/breadcrumbs';
import Modal from '../components/ui/modals';
import Button from '../components/ui/buttons';
import Input from '../components/ui/input';
import { toast } from '../context/toast-context';
import wardsConfig from '../mockdata/wards.json';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../lib/ui-helpers';

const { wardsData: initialWardsData, unitFilters } = wardsConfig;

const WardsPage = () => {
  const [wardsList, setWardsList] = useState(initialWardsData);
  const [search, setSearch] = useState('');
  const [selectedUnit, setSelectedUnit] = useState('All Units');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [isSyncing, setIsSyncing] = useState(false);

  const [showAdmitModal, setShowAdmitModal] = useState(false);
  const [selectedEhrBed, setSelectedEhrBed] = useState(null);

  const [admitData, setAdmitData] = useState({
    wardId: initialWardsData[0]?.id || '',
    bedCode: '',
    patientName: '',
    acuity: 'Moderate',
  });

  const handleSyncTelemetry = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      toast.success('Live bed telemetry synchronized across all clinical wards.', {
        title: 'Telemetry synced',
      });
    }, 800);
  };

  const getFirstAvailableBed = (wardId) => {
    const ward = wardsList.find((w) => w.id === wardId);
    return ward?.beds.find((b) => b.status === 'Available')?.code || '';
  };

  const handleOpenAdmit = (wardId, bedCode) => {
    const targetWardId = wardId || wardsList[0]?.id || '';
    const resolvedBedCode = bedCode || getFirstAvailableBed(targetWardId);
    setAdmitData({
      wardId: targetWardId,
      bedCode: resolvedBedCode,
      patientName: '',
      acuity: 'Moderate',
    });
    setShowAdmitModal(true);
  };

  const handleAdmitSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!admitData.patientName.trim()) {
      toast.error('Please specify patient name for admission.');
      return;
    }
    if (!admitData.bedCode) {
      toast.error('No clean available bed selected in this ward.');
      return;
    }

    const newPatientId = `P-${Math.floor(11100 + Math.random() * 800)}`;
    const colorMap = {
      Critical: 'danger',
      High: 'danger',
      Moderate: 'warning',
      Stable: 'info',
    };

    setWardsList((prev) =>
      prev.map((ward) => {
        if (ward.id !== admitData.wardId) return ward;
        return {
          ...ward,
          beds: ward.beds.map((b) =>
            b.code === admitData.bedCode
              ? {
                  ...b,
                  patient: admitData.patientName.trim(),
                  id: newPatientId,
                  status: 'Occupied',
                  acuity: admitData.acuity,
                  color: colorMap[admitData.acuity] || 'info',
                }
              : b
          ),
        };
      })
    );

    setShowAdmitModal(false);
    toast.success(
      `${admitData.patientName} admitted to ${admitData.bedCode} (${newPatientId}) successfully.`,
      { title: 'Inpatient admission registered' }
    );
  };

  const handleExpediteSanitizing = (wardId, bedCode) => {
    setWardsList((prev) =>
      prev.map((ward) => {
        if (ward.id !== wardId) return ward;
        return {
          ...ward,
          beds: ward.beds.map((b) =>
            b.code === bedCode
              ? { ...b, status: 'Available', acuity: 'Ready', color: 'success' }
              : b
          ),
        };
      })
    );
    toast.success(`Sanitization completed for ${bedCode}. Bed is now Clean & Ready for admission.`, {
      title: 'Bed turnover completed',
    });
  };

  const handleDischargePatient = (wardId, bedCode, patientName) => {
    setWardsList((prev) =>
      prev.map((ward) => {
        if (ward.id !== wardId) return ward;
        return {
          ...ward,
          beds: ward.beds.map((b) =>
            b.code === bedCode
              ? { ...b, patient: null, id: null, status: 'Sanitizing', acuity: 'Cleaning', color: 'warning' }
              : b
          ),
        };
      })
    );
    setSelectedEhrBed(null);
    toast.info(`${patientName} discharged from ${bedCode}. Bed queued for terminal sanitization.`, {
      title: 'Inpatient discharged',
    });
  };

  const filteredWards = useMemo(() => {
    const q = search.toLowerCase();
    return wardsList
      .filter((ward) => selectedUnit === 'All Units' || ward.type === selectedUnit)
      .map((ward) => {
        const filteredBeds = ward.beds.filter((bed) => {
          const matchSearch =
            !q ||
            bed.code.toLowerCase().includes(q) ||
            (bed.patient && bed.patient.toLowerCase().includes(q)) ||
            (bed.id && bed.id.toLowerCase().includes(q)) ||
            ward.name.toLowerCase().includes(q);

          const matchStatus = selectedStatus === 'All' || bed.status === selectedStatus;
          return matchSearch && matchStatus;
        });

        const currentOccupied = ward.beds.filter((b) => b.status === 'Occupied').length;
        return { ...ward, occupied: currentOccupied, beds: filteredBeds };
      })
      .filter((ward) => ward.beds.length > 0);
  }, [wardsList, search, selectedUnit, selectedStatus]);

  const totalCapacity = wardsList.reduce((acc, w) => acc + w.capacity, 0);
  const totalOccupied = wardsList.reduce((acc, w) => acc + w.beds.filter((b) => b.status === 'Occupied').length, 0);
  const totalAvailable = wardsList.reduce((acc, w) => acc + w.beds.filter((b) => b.status === 'Available').length, 0);
  const totalSanitizing = wardsList.reduce((acc, w) => acc + w.beds.filter((b) => b.status === 'Sanitizing').length, 0);

  const availableBedsList = useMemo(() => {
    const ward = wardsList.find((w) => w.id === admitData.wardId);
    return ward ? ward.beds.filter((b) => b.status === 'Available') : [];
  }, [wardsList, admitData.wardId]);

  const kpiCards = [
    {
      label: 'Total bed inventory',
      value: `${totalCapacity} beds`,
      sub: '4 specialized units',
      subClass: 'text-primary-700 dark:text-primary-300',
      icon: Activity,
      box: 'bg-primary/15 border-primary/25 text-primary-700 dark:text-primary-300',
    },
    {
      label: 'Occupied inpatients',
      value: `${totalOccupied} beds`,
      sub: `${Math.round((totalOccupied / totalCapacity) * 100)}% census rate`,
      subClass: 'text-rose-600 dark:text-rose-400',
      icon: AlertTriangle,
      box: 'bg-rose-500/15 border-rose-500/25 text-rose-700 dark:text-rose-300',
    },
    {
      label: 'Available clean beds',
      value: `${totalAvailable} beds`,
      sub: 'Immediate triage ready',
      subClass: 'text-emerald-600 dark:text-emerald-400',
      icon: CheckCircle2,
      box: 'bg-emerald-500/15 border-emerald-500/25 text-emerald-700 dark:text-emerald-300',
    },
    {
      label: 'In sanitization',
      value: `${totalSanitizing} beds`,
      sub: 'Avg 20m cycle remaining',
      subClass: 'text-amber-600 dark:text-amber-400',
      icon: Clock,
      box: 'bg-amber-500/15 border-amber-500/25 text-amber-700 dark:text-amber-300',
    },
  ];

  return (
    <div className="px-4 sm:px-5 lg:px-6 pt-4 sm:pt-5 pb-6 space-y-5 max-w-full">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1
            className={cx(
              FONT_DISPLAY,
              'text-2xl sm:text-3xl font-medium tracking-tight leading-tight truncate',
              ORGANIC_SURFACES.textPrimary
            )}
          >
            Wards &amp; bed capacity
          </h1>
          <p className={cx('mt-1 text-sm', ORGANIC_SURFACES.textMuted)}>
            Real-time hospital bed allocation, ICU isolation suites, occupancy tracking, and transfers
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            variant="glass"
            color="secondary"
            size="sm"
            rounded="full"
            loading={isSyncing}
            leftIcon={<RefreshCw size={15} strokeWidth={1.5} />}
            onClick={handleSyncTelemetry}
          >
            {isSyncing ? 'Syncing telemetry' : 'Sync bed telemetry'}
          </Button>
          <Button
            variant="solid"
            intent="primary"
            size="sm"
            rounded="full"
            leftIcon={<Plus size={15} strokeWidth={1.75} />}
            onClick={() => handleOpenAdmit('', '')}
          >
            Admit to bed
          </Button>
        </div>
      </div>

      <Breadcrumb
        items={[
          { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
          { label: 'Hospital operations' },
          { label: 'Wards & beds' },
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

      {/* Ward Filter Toolbar */}
      <Card padding="p-4" innerClassName="space-y-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          <div className="w-full lg:w-80 shrink-0">
            <Input
              type="search"
              size="sm"
              clearable
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by bed code, patient, ward..."
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            <span className={cx('text-xs font-medium me-1 shrink-0', ORGANIC_SURFACES.textMuted)}>
              Bed status:
            </span>
            {['All', 'Occupied', 'Available', 'Sanitizing'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setSelectedStatus(st)}
                className={cx(
                  'px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition duration-150 cursor-pointer',
                  selectedStatus === st
                    ? 'bg-stone-900 dark:bg-white text-white dark:text-stone-900 shadow-xs'
                    : 'text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/10'
                )}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className={cx('flex items-center gap-1.5 overflow-x-auto pt-3 border-t scrollbar-none', ORGANIC_SURFACES.hairline)}>
          {unitFilters.map((unit) => (
            <button
              key={unit}
              type="button"
              onClick={() => setSelectedUnit(unit)}
              className={cx(
                'px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap shrink-0 transition duration-150 cursor-pointer',
                selectedUnit === unit
                  ? 'bg-primary text-white border-primary shadow-sm shadow-primary/30'
                  : 'bg-white/45 dark:bg-white/5 border-white/70 dark:border-white/15 text-stone-600 dark:text-stone-300 hover:bg-white/75 dark:hover:bg-white/10'
              )}
            >
              {unit}
            </button>
          ))}
        </div>
      </Card>

      {/* Ward Cards & Bed Allocation Grids */}
      <div className="space-y-5">
        {filteredWards.map((ward) => {
          const occPct = Math.round((ward.occupied / ward.capacity) * 100);
          return (
            <Card key={ward.id} padding="p-4 sm:p-5" innerClassName="space-y-4">
              {/* Ward Header */}
              <div className={cx('flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b', ORGANIC_SURFACES.hairline)}>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className={cx(FONT_DISPLAY, 'text-base font-medium truncate', ORGANIC_SURFACES.textPrimary)}>
                      {ward.name}
                    </h2>
                    <Badges color="info" variant="soft" size="sm" rounded="pill" className="shrink-0">
                      {ward.type}
                    </Badges>
                  </div>
                  <p className={cx('text-xs mt-0.5 truncate', ORGANIC_SURFACES.textMuted)}>
                    {ward.floor} · {ward.chargeNurse}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  <div className="text-start sm:text-end">
                    <div className={cx('text-xs tabular-nums', ORGANIC_SURFACES.textMuted)}>
                      Occupancy:{' '}
                      <span className={cx(FONT_MONO, 'font-medium', ORGANIC_SURFACES.textPrimary)}>
                        {ward.occupied}/{ward.capacity}
                      </span>
                    </div>
                    <span className={cx(FONT_MONO, 'text-xs font-medium text-primary-700 dark:text-primary-300 tabular-nums')}>
                      {occPct}% utilized
                    </span>
                  </div>
                  <div className="w-28 sm:w-36 shrink-0">
                    <Progress
                      value={occPct}
                      color={occPct > 85 ? 'danger' : 'primary'}
                      size="sm"
                      rounded="pill"
                    />
                  </div>
                </div>
              </div>

              {/* Bed Slot Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6 gap-3">
                {ward.beds.map((bed) => {
                  const isAvailable = bed.status === 'Available';
                  const isSanitizing = bed.status === 'Sanitizing';

                  return (
                    <div
                      key={bed.code}
                      className={cx(
                        'p-3 rounded-2xl border backdrop-blur-md transition duration-150 text-xs flex flex-col justify-between',
                        ORGANIC_SURFACES.glassRim,
                        isAvailable
                          ? 'bg-emerald-500/10 border-emerald-500/25'
                          : isSanitizing
                            ? 'bg-amber-500/10 border-amber-500/25'
                            : cx(ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)
                      )}
                    >
                      <div className="flex items-center justify-between mb-2 gap-1">
                        <span className={cx(FONT_MONO, 'font-medium text-xs shrink-0', ORGANIC_SURFACES.textPrimary)}>
                          {bed.code}
                        </span>
                        <Badges color={bed.color} variant="soft" size="sm" rounded="pill" className="shrink-0">
                          {bed.acuity}
                        </Badges>
                      </div>

                      {bed.patient ? (
                        <div className="space-y-0.5 min-w-0 py-0.5">
                          <div className={cx('font-medium truncate text-xs', ORGANIC_SURFACES.textPrimary)} title={bed.patient}>
                            {bed.patient}
                          </div>
                          <div className={cx(FONT_MONO, 'text-xs truncate', ORGANIC_SURFACES.textMuted)}>
                            {bed.id}
                          </div>
                        </div>
                      ) : (
                        <div className="py-0.5 min-w-0">
                          <div
                            className={cx(
                              'font-medium text-xs flex items-center gap-1 truncate',
                              isAvailable ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                            )}
                          >
                            {isAvailable ? (
                              <>
                                <CheckCircle2 size={14} strokeWidth={1.75} className="shrink-0" />
                                <span className="truncate">Clean &amp; ready</span>
                              </>
                            ) : (
                              <>
                                <Clock size={14} strokeWidth={1.75} className="shrink-0" />
                                <span className="truncate">Sanitizing</span>
                              </>
                            )}
                          </div>
                          <div className={cx('text-xs mt-0.5 truncate', ORGANIC_SURFACES.textMuted)}>
                            {isAvailable ? 'Immediate admit' : 'Est 20m remaining'}
                          </div>
                        </div>
                      )}

                      <div className={cx('mt-3 pt-2 border-t flex items-center justify-between text-xs gap-1', ORGANIC_SURFACES.hairline)}>
                        <span className={cx('capitalize truncate', ORGANIC_SURFACES.textMuted)}>{bed.status}</span>
                        {isAvailable ? (
                          <button
                            type="button"
                            onClick={() => handleOpenAdmit(ward.id, bed.code)}
                            className="font-medium text-primary-700 dark:text-primary-300 hover:underline cursor-pointer shrink-0"
                          >
                            Assign
                          </button>
                        ) : isSanitizing ? (
                          <button
                            type="button"
                            onClick={() => handleExpediteSanitizing(ward.id, bed.code)}
                            className="font-medium text-amber-600 dark:text-amber-400 hover:underline cursor-pointer shrink-0"
                          >
                            Expedite
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedEhrBed({ ward, bed })}
                            className={cx(
                              'font-medium hover:text-primary cursor-pointer inline-flex items-center gap-1 shrink-0',
                              ORGANIC_SURFACES.textSecondary
                            )}
                          >
                            <User size={12} strokeWidth={1.5} />
                            <span>EHR</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          );
        })}

        {filteredWards.length === 0 && (
          <Card padding="p-10" className={cx('text-center text-sm', ORGANIC_SURFACES.textMuted)}>
            No hospital wards or bed units match your selected filter criteria.
          </Card>
        )}
      </div>

      {/* Admit Patient to Bed Modal */}
      <Modal
        open={showAdmitModal}
        onClose={() => setShowAdmitModal(false)}
        title="Admit patient to bed unit"
        description="Assign an inpatient to an active, sanitization-cleared hospital bed."
        size="md"
        color="primary"
        primaryAction={{
          label: 'Confirm admission',
          onClick: handleAdmitSubmit,
        }}
        secondaryAction={{
          label: 'Cancel',
          onClick: () => setShowAdmitModal(false),
        }}
      >
        <form onSubmit={handleAdmitSubmit} className="space-y-3.5 pt-1">
          <Input
            label="Patient full name"
            required
            value={admitData.patientName}
            onChange={(e) => setAdmitData((prev) => ({ ...prev, patientName: e.target.value }))}
            placeholder="e.g. Johnathan Miller"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Input
              type="select"
              label="Target ward"
              value={admitData.wardId}
              onChange={(e) => {
                const targetW = wardsList.find((w) => w.id === e.target.value);
                const firstAvail = targetW?.beds.find((b) => b.status === 'Available')?.code || '';
                setAdmitData((prev) => ({ ...prev, wardId: e.target.value, bedCode: firstAvail }));
              }}
              options={wardsList.map((w) => ({ label: w.name, value: w.id }))}
            />
            <Input
              type="select"
              label="Bed slot"
              required
              value={admitData.bedCode}
              onChange={(e) => setAdmitData((prev) => ({ ...prev, bedCode: e.target.value }))}
              options={
                availableBedsList.length === 0
                  ? [{ label: 'No clean beds in ward', value: '' }]
                  : availableBedsList.map((b) => ({ label: `${b.code} (Available)`, value: b.code }))
              }
            />
          </div>

          <div>
            <span className={cx('block text-xs font-medium mb-1.5', ORGANIC_SURFACES.textSecondary)}>
              Clinical acuity level
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['Critical', 'High', 'Moderate', 'Stable'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setAdmitData((prev) => ({ ...prev, acuity: lvl }))}
                  className={cx(
                    'px-3 py-2 rounded-full border text-xs font-medium transition duration-150 cursor-pointer text-center',
                    admitData.acuity === lvl
                      ? 'bg-primary text-white border-primary shadow-sm shadow-primary/30'
                      : 'bg-white/45 dark:bg-white/5 border-white/70 dark:border-white/15 text-stone-700 dark:text-stone-300 hover:bg-white/75 dark:hover:bg-white/10'
                  )}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </form>
      </Modal>

      {/* Bed EHR Inpatient Telemetry Modal */}
      {selectedEhrBed && (
        <Modal
          open={Boolean(selectedEhrBed)}
          onClose={() => setSelectedEhrBed(null)}
          title={`Inpatient EHR · ${selectedEhrBed.bed.patient}`}
          description={`Allocated to ${selectedEhrBed.bed.code} in ${selectedEhrBed.ward.name}`}
          size="lg"
          color="primary"
          primaryAction={{
            label: 'Close EHR',
            onClick: () => setSelectedEhrBed(null),
          }}
          secondaryAction={{
            label: 'Discharge patient',
            onClick: () =>
              handleDischargePatient(
                selectedEhrBed.ward.id,
                selectedEhrBed.bed.code,
                selectedEhrBed.bed.patient
              ),
          }}
        >
          <div className="space-y-4 text-xs pt-1">
            <div
              className={cx(
                'flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl border',
                ORGANIC_SURFACES.raised,
                ORGANIC_SURFACES.hairline
              )}
            >
              <div>
                <span className={cx('block text-xs', ORGANIC_SURFACES.textMuted)}>Admission record</span>
                <span className={cx(FONT_MONO, 'font-medium text-sm block mt-0.5', ORGANIC_SURFACES.textPrimary)}>
                  {selectedEhrBed.bed.id}
                </span>
                <p className={cx('mt-0.5', ORGANIC_SURFACES.textMuted)}>
                  {selectedEhrBed.ward.floor} · {selectedEhrBed.ward.chargeNurse}
                </p>
              </div>
              <Badges color={selectedEhrBed.bed.color} variant="solid" size="md" rounded="pill" className="w-fit">
                {selectedEhrBed.bed.acuity} acuity inpatient
              </Badges>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className={cx('p-3 rounded-2xl border', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
                <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-medium mb-1">
                  <Heart size={14} strokeWidth={1.5} />
                  <span>Heart rate</span>
                </div>
                <div className={cx(FONT_MONO, 'text-lg font-medium tabular-nums', ORGANIC_SURFACES.textPrimary)}>78 bpm</div>
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">Normal sinus</span>
              </div>

              <div className={cx('p-3 rounded-2xl border', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
                <div className="flex items-center gap-1.5 text-cyan-600 dark:text-cyan-400 font-medium mb-1">
                  <TrendingUp size={14} strokeWidth={1.5} />
                  <span>Pulse SpO2</span>
                </div>
                <div className={cx(FONT_MONO, 'text-lg font-medium tabular-nums', ORGANIC_SURFACES.textPrimary)}>98%</div>
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">Room air</span>
              </div>

              <div className={cx('p-3 rounded-2xl border', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
                <div className="flex items-center gap-1.5 text-violet-600 dark:text-violet-400 font-medium mb-1">
                  <Activity size={14} strokeWidth={1.5} />
                  <span>Blood pressure</span>
                </div>
                <div className={cx(FONT_MONO, 'text-lg font-medium tabular-nums', ORGANIC_SURFACES.textPrimary)}>122/78</div>
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">Normotensive</span>
              </div>

              <div className={cx('p-3 rounded-2xl border', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
                <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-medium mb-1">
                  <Clock size={14} strokeWidth={1.5} />
                  <span>Temperature</span>
                </div>
                <div className={cx(FONT_MONO, 'text-lg font-medium tabular-nums', ORGANIC_SURFACES.textPrimary)}>36.8°C</div>
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">Afebrile</span>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default WardsPage;
