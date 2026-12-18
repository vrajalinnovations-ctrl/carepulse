import { useState, useMemo } from 'react';
import {
  Home,
  Plus,
  Activity,
  Clock,
  Heart,
  AlertTriangle,
  CheckCircle2,
  User,
} from 'lucide-react';
import Card from '../components/ui/card';
import Badges from '../components/ui/badges';
import Breadcrumb from '../components/ui/breadcrumbs';
import Modal from '../components/ui/modals';
import Button from '../components/ui/buttons';
import Input from '../components/ui/input';
import Table from '../components/ui/table';
import { toast } from '../context/toast-context';
import patientsData from '../mockdata/patients.json';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../lib/ui-helpers';

const { patients: initialPatients, wards } = patientsData;

const ACUITY_BADGE_MAP = {
  Critical: 'danger',
  Urgent: 'danger',
  Observation: 'warning',
  Stable: 'success',
};

const ACUITY_FILTERS = ['All', 'Critical', 'Urgent', 'Observation', 'Stable'];
const BLOOD_GROUPS = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

const INITIAL_NEW_PATIENT = {
  name: '',
  age: 45,
  gender: 'Male',
  blood: 'O+',
  ward: 'Cardiology',
  bed: 'CCU-Bed 05',
  doctor: 'Dr. Sarah Mitchell',
  diagnosis: '',
  status: 'Stable',
};

const getInitials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

export const Patients = () => {
  const [patientsList, setPatientsList] = useState(initialPatients);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWard, setSelectedWard] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedChartPatient, setSelectedChartPatient] = useState(null);
  const [newPatient, setNewPatient] = useState(INITIAL_NEW_PATIENT);

  const handleAddPatientSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!newPatient.name.trim() || !newPatient.diagnosis.trim()) {
      toast.error('Please specify patient name and primary admission diagnosis.');
      return;
    }

    const newId = `P-${Math.floor(10750 + Math.random() * 400)}`;
    const statusColorMap = {
      Critical: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30',
      Urgent: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30',
      Observation: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
      Stable: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    };

    const created = {
      id: newId,
      name: newPatient.name.trim(),
      age: Number(newPatient.age) || 45,
      gender: newPatient.gender,
      blood: newPatient.blood,
      ward: newPatient.ward,
      bed: newPatient.bed || 'Ward-302B',
      doctor: newPatient.doctor || 'Dr. Sarah Mitchell',
      admitted: '2026-03-22',
      stay: '1 day',
      diagnosis: newPatient.diagnosis.trim(),
      vitals: { hr: 76, bp: '120/78', spo2: '98%', temp: '98.6°F' },
      status: newPatient.status,
      statusColor: statusColorMap[newPatient.status] || statusColorMap.Stable,
    };

    setPatientsList((prev) => [created, ...prev]);
    setShowAddModal(false);
    setNewPatient(INITIAL_NEW_PATIENT);
    toast.success(
      `Patient ${created.name} (${newId}) admitted to ${created.ward} under ${created.doctor}.`,
      { title: 'Inpatient admitted to registry' }
    );
  };

  const filteredPatients = useMemo(() => {
    const query = searchTerm.toLowerCase();
    return patientsList.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(query) ||
        p.id.toLowerCase().includes(query) ||
        p.diagnosis.toLowerCase().includes(query) ||
        p.doctor.toLowerCase().includes(query);
      const matchesWard = selectedWard === 'All' || p.ward === selectedWard;
      const matchesStatus = selectedStatus === 'All' || p.status === selectedStatus;
      return matchesSearch && matchesWard && matchesStatus;
    });
  }, [patientsList, searchTerm, selectedWard, selectedStatus]);

  const kpiData = useMemo(() => {
    const total = patientsList.length;
    const critical = patientsList.filter((p) => p.status === 'Critical').length;
    const observation = patientsList.filter((p) => p.status === 'Observation').length;
    const stable = patientsList.filter((p) => p.status === 'Stable').length;
    return { total, critical, observation, stable };
  }, [patientsList]);

  const kpiCards = [
    {
      label: 'Total inpatients',
      value: `${kpiData.total} Admitted`,
      sub: 'Across 6 clinical wards',
      subClass: 'text-primary',
      icon: User,
      iconTone: 'bg-primary/10 text-primary border-primary/20',
    },
    {
      label: 'Critical ICU',
      value: `${kpiData.critical} Cases`,
      sub: 'Continuous telemetry',
      subClass: 'text-rose-600 dark:text-rose-400',
      icon: AlertTriangle,
      iconTone: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    },
    {
      label: 'Under observation',
      value: `${kpiData.observation} Patients`,
      sub: '4h vitals cadence',
      subClass: 'text-amber-600 dark:text-amber-400',
      icon: Clock,
      iconTone: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    },
    {
      label: 'Stable & recovery',
      value: `${kpiData.stable} Ready`,
      sub: 'Clearance track',
      subClass: 'text-emerald-600 dark:text-emerald-400',
      icon: CheckCircle2,
      iconTone: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    },
  ];

  const tableColumns = [
    {
      key: 'name',
      title: 'Patient & ID',
      render: (_, patient) => (
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-full bg-primary/15 border border-primary/25 text-primary flex items-center justify-center text-xs font-semibold shrink-0">
            {getInitials(patient.name)}
          </div>
          <div className="min-w-0">
            <div className={cx('font-semibold text-sm truncate', ORGANIC_SURFACES.textPrimary)}>
              {patient.name}
            </div>
            <div className={cx('flex items-center gap-1.5 text-xs', FONT_MONO, ORGANIC_SURFACES.textMuted)}>
              <span>{patient.id}</span>
              <span>·</span>
              <span>{patient.age}y/{patient.gender}</span>
              <span>·</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{patient.blood}</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'ward',
      title: 'Ward & Bed',
      render: (_, patient) => (
        <div>
          <div className={cx('font-medium text-xs', ORGANIC_SURFACES.textPrimary)}>{patient.ward}</div>
          <div className={cx('text-xs tabular-nums', FONT_MONO, ORGANIC_SURFACES.textMuted)}>
            {patient.bed} · {patient.stay}
          </div>
        </div>
      ),
    },
    {
      key: 'diagnosis',
      title: 'Diagnosis',
      render: (diagnosis, patient) => (
        <div className="max-w-52">
          <div className={cx('font-medium text-xs truncate', ORGANIC_SURFACES.textPrimary)} title={diagnosis}>
            {diagnosis}
          </div>
          <div className={cx('text-xs', ORGANIC_SURFACES.textMuted)}>
            Admitted {patient.admitted}
          </div>
        </div>
      ),
    },
    {
      key: 'vitals',
      title: 'Vitals Telemetry',
      render: (vitals) => (
        <div className={cx('flex items-center gap-2 text-xs tabular-nums whitespace-nowrap', FONT_MONO)}>
          <span className="text-rose-600 dark:text-rose-400 font-semibold">{vitals.hr} bpm</span>
          <span className={ORGANIC_SURFACES.textMuted}>·</span>
          <span className="text-teal-600 dark:text-teal-400 font-semibold">{vitals.bp}</span>
          <span className={ORGANIC_SURFACES.textMuted}>·</span>
          <span className="text-cyan-600 dark:text-cyan-400 font-semibold">{vitals.spo2}</span>
        </div>
      ),
    },
    {
      key: 'doctor',
      title: 'Attending',
      render: (doctor) => (
        <span className={cx('text-xs font-medium whitespace-nowrap', ORGANIC_SURFACES.textSecondary)}>
          {doctor}
        </span>
      ),
    },
    {
      key: 'status',
      title: 'Acuity',
      render: (status) => (
        <Badges
          variant="soft"
          rounded="pill"
          size="sm"
          color={ACUITY_BADGE_MAP[status] || 'primary'}
        >
          {status}
        </Badges>
      ),
    },
    {
      key: 'actions',
      title: 'Chart',
      align: 'end',
      render: (_, patient) => (
        <Button
          size="xs"
          variant="glass"
          rounded="full"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedChartPatient(patient);
          }}
        >
          View EHR
        </Button>
      ),
    },
  ];

  return (
    <div className="px-4 sm:px-5 lg:px-6 pt-4 sm:pt-5 pb-6 space-y-5 max-w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className={cx('text-xl sm:text-2xl font-semibold tracking-tight', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
              Patient directory &amp; registry
            </h1>
            <Badges variant="soft" color="primary" rounded="pill" size="sm">
              {filteredPatients.length} Active records
            </Badges>
          </div>
          <p className={cx('mt-1 text-xs sm:text-sm', ORGANIC_SURFACES.textSecondary)}>
            Electronic health records, active inpatient admissions, bedside vitals, and attending physicians
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto shrink-0">
          <Button
            color="primary"
            size="sm"
            rounded="full"
            leftIcon={<Plus className="w-3.5 h-3.5" />}
            onClick={() => setShowAddModal(true)}
            className="flex-1 sm:flex-initial"
          >
            Admit patient
          </Button>
        </div>
      </div>

      <Breadcrumb
        items={[
          { label: 'Home', href: '/', icon: <Home className="w-3.5 h-3.5" /> },
          { label: 'Hospital Operations' },
          { label: 'Patient Registry' },
        ]}
      />

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((item) => {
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

      {/* Filter & Search Toolbar */}
      <Card padding="p-4" innerClassName="space-y-3">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="flex-1 min-w-0">
            <Input
              type="search"
              size="sm"
              variant="outline"
              clearable
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search patient name, ID, diagnosis, or physician..."
              className="w-full"
            />
          </div>
          <div className="w-full md:w-56 shrink-0">
            <Input
              type="select"
              size="sm"
              variant="outline"
              value={selectedWard}
              onChange={(e) => setSelectedWard(e.target.value)}
              options={wards.map((ward) => ({
                label: ward === 'All' ? 'All clinical wards' : ward,
                value: ward,
              }))}
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
          {ACUITY_FILTERS.map((status) => {
            const active = selectedStatus === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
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
                {status === 'All' ? 'All acuity' : status}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Mobile Cards */}
      <div className="block lg:hidden space-y-3">
        {filteredPatients.map((patient) => (
          <Card key={patient.id} padding="p-4" innerClassName="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-full bg-primary/15 border border-primary/25 text-primary flex items-center justify-center text-xs font-semibold shrink-0">
                  {getInitials(patient.name)}
                </div>
                <div className="min-w-0">
                  <div className={cx('font-semibold text-sm truncate', ORGANIC_SURFACES.textPrimary)}>
                    {patient.name}
                  </div>
                  <div className={cx('flex items-center gap-1 text-xs tabular-nums', FONT_MONO, ORGANIC_SURFACES.textMuted)}>
                    <span>{patient.id}</span>
                    <span>·</span>
                    <span>{patient.age}y/{patient.gender}</span>
                    <span>·</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{patient.blood}</span>
                  </div>
                </div>
              </div>
              <Badges
                variant="soft"
                rounded="pill"
                size="sm"
                color={ACUITY_BADGE_MAP[patient.status] || 'primary'}
              >
                {patient.status}
              </Badges>
            </div>

            <div className={cx('p-3 rounded-2xl border text-xs space-y-1', ORGANIC_SURFACES.raised)}>
              <div className="flex items-center justify-between gap-2">
                <span className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>{patient.ward}</span>
                <span className={cx('tabular-nums', FONT_MONO, ORGANIC_SURFACES.textMuted)}>{patient.bed}</span>
              </div>
              <p className={cx('truncate', ORGANIC_SURFACES.textSecondary)}>
                Diagnosis: <strong className={ORGANIC_SURFACES.textPrimary}>{patient.diagnosis}</strong>
              </p>
            </div>

            <div className={cx('flex items-center justify-between px-3 py-2 rounded-xl border text-xs tabular-nums', FONT_MONO, ORGANIC_SURFACES.raised)}>
              <span className="text-rose-600 dark:text-rose-400 font-semibold">{patient.vitals.hr} bpm</span>
              <span className={ORGANIC_SURFACES.textMuted}>|</span>
              <span className="text-teal-600 dark:text-teal-400 font-semibold">{patient.vitals.bp}</span>
              <span className={ORGANIC_SURFACES.textMuted}>|</span>
              <span className="text-cyan-600 dark:text-cyan-400 font-semibold">{patient.vitals.spo2}</span>
            </div>

            <div className={cx('flex items-center justify-between pt-2.5 border-t text-xs', ORGANIC_SURFACES.hairline)}>
              <span className={cx('truncate max-w-48', ORGANIC_SURFACES.textMuted)}>
                {patient.doctor}
              </span>
              <Button
                size="xs"
                color="primary"
                rounded="full"
                onClick={() => setSelectedChartPatient(patient)}
              >
                View EHR
              </Button>
            </div>
          </Card>
        ))}

        {filteredPatients.length === 0 && (
          <Card padding="p-10" innerClassName="text-center">
            <p className={cx('text-sm', ORGANIC_SURFACES.textMuted)}>
              No patient records match your selected filter or search criteria.
            </p>
          </Card>
        )}
      </div>

      {/* Desktop Registry Table */}
      <Card padding="p-0" className="hidden lg:block overflow-hidden">
        <Table
          rowKey="id"
          columns={tableColumns}
          data={filteredPatients}
          onRowClick={(patient) => setSelectedChartPatient(patient)}
          emptyMessage="No patient records match your selected filter or search criteria."
        />
      </Card>

      {/* Add Patient Admission Modal */}
      <Modal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Admit inpatient to registry"
        description="Register a new inpatient encounter, ward bed allocation, and initial triage status"
        size="lg"
        color="primary"
        variant="glass"
        primaryAction={{
          label: 'Confirm admission',
          onClick: handleAddPatientSubmit,
        }}
        secondaryAction={{
          label: 'Cancel',
          variant: 'outline',
          onClick: () => setShowAddModal(false),
        }}
      >
        <form onSubmit={handleAddPatientSubmit} className="space-y-4 pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Full patient name"
              required
              size="sm"
              variant="outline"
              value={newPatient.name}
              onChange={(e) => setNewPatient((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="e.g. Alexander Sterling"
            />
            <Input
              label="Age (years)"
              type="number"
              size="sm"
              variant="outline"
              value={newPatient.age}
              onChange={(e) => setNewPatient((prev) => ({ ...prev, age: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Gender"
              type="select"
              size="sm"
              variant="outline"
              value={newPatient.gender}
              onChange={(e) => setNewPatient((prev) => ({ ...prev, gender: e.target.value }))}
              options={['Male', 'Female', 'Other']}
            />
            <Input
              label="Blood group"
              type="select"
              size="sm"
              variant="outline"
              value={newPatient.blood}
              onChange={(e) => setNewPatient((prev) => ({ ...prev, blood: e.target.value }))}
              options={BLOOD_GROUPS}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Assigned clinical ward"
              type="select"
              size="sm"
              variant="outline"
              value={newPatient.ward}
              onChange={(e) => setNewPatient((prev) => ({ ...prev, ward: e.target.value }))}
              options={wards.filter((w) => w !== 'All')}
            />
            <Input
              label="Attending physician"
              size="sm"
              variant="outline"
              value={newPatient.doctor}
              onChange={(e) => setNewPatient((prev) => ({ ...prev, doctor: e.target.value }))}
            />
          </div>

          <Input
            label="Primary admission diagnosis"
            required
            size="sm"
            variant="outline"
            value={newPatient.diagnosis}
            onChange={(e) => setNewPatient((prev) => ({ ...prev, diagnosis: e.target.value }))}
            placeholder="e.g. Acute Coronary Syndrome"
          />

          <div className="space-y-1.5">
            <span className={cx('block text-xs font-medium', ORGANIC_SURFACES.textSecondary)}>
              Clinical acuity status
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['Critical', 'Urgent', 'Observation', 'Stable'].map((st) => {
                const active = newPatient.status === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setNewPatient((prev) => ({ ...prev, status: st }))}
                    className={cx(
                      'px-3 py-1.5 rounded-full border text-xs font-medium cursor-pointer text-center transition duration-150',
                      active
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : cx(
                            'bg-white/40 dark:bg-white/5 hover:bg-white/70 dark:hover:bg-white/10',
                            ORGANIC_SURFACES.hairline,
                            ORGANIC_SURFACES.textSecondary
                          )
                    )}
                  >
                    {st}
                  </button>
                );
              })}
            </div>
          </div>
        </form>
      </Modal>

      {/* Patient Electronic Health Record (EHR) Chart Modal */}
      {selectedChartPatient && (
        <Modal
          open={Boolean(selectedChartPatient)}
          onClose={() => setSelectedChartPatient(null)}
          title={`Electronic health record · ${selectedChartPatient.name}`}
          description={`Record ${selectedChartPatient.id} · ${selectedChartPatient.age}y / ${selectedChartPatient.gender} · Blood ${selectedChartPatient.blood}`}
          size="lg"
          color="primary"
          variant="glass"
          primaryAction={{
            label: 'Close chart',
            onClick: () => setSelectedChartPatient(null),
          }}
        >
          <div className="space-y-4 text-xs pt-1">
            <div className={cx('p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2', ORGANIC_SURFACES.raised)}>
              <div>
                <span className={cx('block', ORGANIC_SURFACES.textMuted)}>Primary diagnosis</span>
                <span className={cx('font-semibold text-sm block mt-0.5', ORGANIC_SURFACES.textPrimary)}>
                  {selectedChartPatient.diagnosis}
                </span>
                <p className={cx('mt-0.5', ORGANIC_SURFACES.textSecondary)}>
                  Admitted {selectedChartPatient.admitted} · Stay {selectedChartPatient.stay}
                </p>
              </div>
              <Badges
                variant="soft"
                rounded="pill"
                size="sm"
                color={ACUITY_BADGE_MAP[selectedChartPatient.status] || 'primary'}
              >
                {selectedChartPatient.status} acuity
              </Badges>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className={cx('p-3 rounded-2xl border', ORGANIC_SURFACES.raised)}>
                <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-medium mb-1">
                  <Heart className="w-3.5 h-3.5" />
                  <span>Heart rate</span>
                </div>
                <div className={cx('text-lg font-semibold text-rose-600 dark:text-rose-400 tabular-nums', FONT_MONO)}>
                  {selectedChartPatient.vitals.hr} bpm
                </div>
                <span className={ORGANIC_SURFACES.textMuted}>Sinus rhythm</span>
              </div>

              <div className={cx('p-3 rounded-2xl border', ORGANIC_SURFACES.raised)}>
                <div className="flex items-center gap-1.5 text-teal-600 dark:text-teal-400 font-medium mb-1">
                  <Activity className="w-3.5 h-3.5" />
                  <span>Blood pressure</span>
                </div>
                <div className={cx('text-lg font-semibold tabular-nums', FONT_MONO, ORGANIC_SURFACES.textPrimary)}>
                  {selectedChartPatient.vitals.bp}
                </div>
                <span className={ORGANIC_SURFACES.textMuted}>Non-invasive</span>
              </div>

              <div className={cx('p-3 rounded-2xl border', ORGANIC_SURFACES.raised)}>
                <div className="flex items-center gap-1.5 text-cyan-600 dark:text-cyan-400 font-medium mb-1">
                  <Activity className="w-3.5 h-3.5" />
                  <span>Pulse SpO2</span>
                </div>
                <div className={cx('text-lg font-semibold text-cyan-600 dark:text-cyan-400 tabular-nums', FONT_MONO)}>
                  {selectedChartPatient.vitals.spo2}
                </div>
                <span className={ORGANIC_SURFACES.textMuted}>Room air</span>
              </div>

              <div className={cx('p-3 rounded-2xl border', ORGANIC_SURFACES.raised)}>
                <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-medium mb-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Temperature</span>
                </div>
                <div className={cx('text-lg font-semibold tabular-nums', FONT_MONO, ORGANIC_SURFACES.textPrimary)}>
                  {selectedChartPatient.vitals.temp}
                </div>
                <span className={ORGANIC_SURFACES.textMuted}>Afebrile</span>
              </div>
            </div>

            <div className={cx('p-3.5 rounded-2xl border space-y-1.5', ORGANIC_SURFACES.raised)}>
              <span className={cx('font-semibold block', ORGANIC_SURFACES.textPrimary)}>
                Clinical location &amp; supervision
              </span>
              <div className={cx('flex flex-col sm:flex-row sm:items-center justify-between gap-1', ORGANIC_SURFACES.textSecondary)}>
                <span>
                  Ward &amp; bed: <strong className={ORGANIC_SURFACES.textPrimary}>{selectedChartPatient.ward} ({selectedChartPatient.bed})</strong>
                </span>
                <span>
                  Attending: <strong className={ORGANIC_SURFACES.textPrimary}>{selectedChartPatient.doctor}</strong>
                </span>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Patients;
