import { useState, useMemo } from 'react';
import {
  Home,
  Plus,
  CheckCircle2,
  Clock,
  AlertCircle,
  Activity,
} from 'lucide-react';
import Card from '../components/ui/card';
import Table from '../components/ui/table';
import Badges from '../components/ui/badges';
import Breadcrumb from '../components/ui/breadcrumbs';
import Modal from '../components/ui/modals';
import Button from '../components/ui/buttons';
import Input from '../components/ui/input';
import Pagination from '../components/ui/pagination';
import { toast } from '../context/toast-context';
import tablesConfig from '../mockdata/tables.json';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../lib/ui-helpers';

const { encountersData: initialEncounters, departmentFilters } = tablesConfig;
const STATUS_FILTERS = ['All', 'In Treatment', 'Observation', 'Admitted', 'Discharged'];

const TablesPage = () => {
  const [encountersList, setEncountersList] = useState(initialEncounters);
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [showNewModal, setShowNewModal] = useState(false);
  const [newEncounter, setNewEncounter] = useState({
    patientName: '',
    ageGender: '45y / Male',
    diagnosis: '',
    department: 'Cardiology',
    physician: 'Dr. Sarah Jenkins',
    wardBed: 'Ward 3B · Bed 10',
    acuity: 'Moderate',
    status: 'Admitted',
    billedAmount: '$6,400',
  });
  const pageSize = 5;

  const filteredData = useMemo(() => {
    return encountersList.filter((item) => {
      const q = search.toLowerCase();
      const matchSearch =
        item.patientName.toLowerCase().includes(q) ||
        item.patientId.toLowerCase().includes(q) ||
        item.diagnosis.toLowerCase().includes(q) ||
        item.physician.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q);

      const matchDept = selectedDept === 'All' || item.department === selectedDept;
      const matchStatus = selectedStatus === 'All' || item.status === selectedStatus;

      return matchSearch && matchDept && matchStatus;
    });
  }, [encountersList, search, selectedDept, selectedStatus]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedData = useMemo(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, safeCurrentPage, pageSize]);

  const handleCreateEncounter = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!newEncounter.patientName.trim() || !newEncounter.diagnosis.trim()) {
      toast.error('Please enter patient name and primary diagnosis.');
      return;
    }

    const acuityColorMap = {
      Critical: 'danger',
      High: 'danger',
      Moderate: 'warning',
      Normal: 'success',
    };
    const statusColorMap = {
      'In Treatment': 'warning',
      Observation: 'info',
      Admitted: 'info',
      Discharged: 'secondary',
    };

    const newId = `ENC-${Math.floor(8100 + Math.random() * 800)}`;
    const newPatId = `P-${Math.floor(10820 + Math.random() * 500)}`;
    const created = {
      id: newId,
      patientName: newEncounter.patientName.trim(),
      patientId: newPatId,
      ageGender: newEncounter.ageGender || '45y / Male',
      physician: newEncounter.physician || 'Dr. Sarah Jenkins',
      specialty: newEncounter.department,
      department: newEncounter.department,
      wardBed: newEncounter.wardBed || 'Ward 3B · Bed 10',
      admissionDate: 'Just now',
      los: '1 day',
      diagnosis: newEncounter.diagnosis.trim(),
      acuity: newEncounter.acuity,
      acuityColor: acuityColorMap[newEncounter.acuity] || 'warning',
      status: newEncounter.status,
      statusColor: statusColorMap[newEncounter.status] || 'info',
      insuranceClaim: `CLM-${Math.floor(49200 + Math.random() * 700)}`,
      billedAmount: newEncounter.billedAmount || '$6,400',
      claimStatus: 'Pending',
    };

    setEncountersList((prev) => [created, ...prev]);
    setCurrentPage(1);
    setShowNewModal(false);
    setNewEncounter({
      patientName: '',
      ageGender: '45y / Male',
      diagnosis: '',
      department: 'Cardiology',
      physician: 'Dr. Sarah Jenkins',
      wardBed: 'Ward 3B · Bed 10',
      acuity: 'Moderate',
      status: 'Admitted',
      billedAmount: '$6,400',
    });
    toast.success(`Encounter ${newId} created for ${created.patientName}.`, {
      title: 'Encounter logged',
    });
  };

  const columns = [
    {
      key: 'patient',
      title: 'Patient record',
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary/15 text-primary-700 dark:text-primary-300 font-medium text-xs flex items-center justify-center shrink-0 border border-primary/25">
            {row.patientName
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </div>
          <div className="min-w-0">
            <div className={cx('font-medium leading-tight truncate', ORGANIC_SURFACES.textPrimary)}>
              {row.patientName}
            </div>
            <div className={cx(FONT_MONO, 'text-xs mt-0.5 tabular-nums', ORGANIC_SURFACES.textMuted)}>
              {row.patientId} · {row.ageGender}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'diagnosis',
      title: 'Clinical encounter',
      render: (_, row) => (
        <div>
          <div className={cx('font-medium text-xs', ORGANIC_SURFACES.textPrimary)}>
            {row.diagnosis}
          </div>
          <div className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
            {row.wardBed}
          </div>
        </div>
      ),
    },
    {
      key: 'physician',
      title: 'Attending physician',
      render: (_, row) => (
        <div>
          <div className={cx('font-medium text-xs', ORGANIC_SURFACES.textPrimary)}>
            {row.physician}
          </div>
          <div className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
            {row.specialty}
          </div>
        </div>
      ),
    },
    {
      key: 'admission',
      title: 'Admission',
      render: (_, row) => (
        <div>
          <div className={cx('text-xs font-medium', ORGANIC_SURFACES.textPrimary)}>
            {row.admissionDate}
          </div>
          <div className={cx('text-xs mt-0.5 tabular-nums', ORGANIC_SURFACES.textMuted)}>
            LOS: {row.los}
          </div>
        </div>
      ),
    },
    {
      key: 'acuity',
      title: 'Acuity',
      render: (_, row) => (
        <Badges color={row.acuityColor} variant="soft" size="sm" rounded="pill">
          {row.acuity}
        </Badges>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      render: (_, row) => (
        <Badges color={row.statusColor} variant="solid" size="sm" rounded="pill">
          {row.status}
        </Badges>
      ),
    },
    {
      key: 'billing',
      title: 'Insurance claim',
      align: 'right',
      render: (_, row) => (
        <div className="text-end">
          <div className={cx(FONT_MONO, 'font-medium text-xs tabular-nums', ORGANIC_SURFACES.textPrimary)}>
            {row.billedAmount}
          </div>
          <div className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
            {row.claimStatus}
          </div>
        </div>
      ),
    },
  ];

  const stats = [
    {
      label: 'Total encounters',
      value: encountersList.length,
      sub: '+8.4% this month',
      subClass: 'text-emerald-600 dark:text-emerald-400',
      icon: Activity,
      iconBox: 'bg-primary/15 border-primary/25 text-primary-700 dark:text-primary-300',
    },
    {
      label: 'Active treatment',
      value: encountersList.filter((e) => e.status === 'In Treatment' || e.status === 'Admitted').length,
      sub: 'Active inpatient care',
      subClass: 'text-cyan-600 dark:text-cyan-400',
      icon: Clock,
      iconBox: 'bg-cyan-500/15 border-cyan-500/25 text-cyan-700 dark:text-cyan-300',
    },
    {
      label: 'Discharged',
      value: encountersList.filter((e) => e.status === 'Discharged').length,
      sub: '100% beds sanitized',
      subClass: 'text-emerald-600 dark:text-emerald-400',
      icon: CheckCircle2,
      iconBox: 'bg-emerald-500/15 border-emerald-500/25 text-emerald-700 dark:text-emerald-300',
    },
    {
      label: 'Claims in review',
      value: encountersList.filter((e) => e.claimStatus !== 'Approved').length,
      sub: 'Avg 3.2 days turnaround',
      subClass: 'text-amber-600 dark:text-amber-400',
      icon: AlertCircle,
      iconBox: 'bg-amber-500/15 border-amber-500/25 text-amber-700 dark:text-amber-300',
    },
  ];

  return (
    <div className="px-4 sm:px-5 lg:px-6 pt-4 sm:pt-5 pb-6 space-y-5 max-w-full">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1
            className={cx(
              FONT_DISPLAY,
              'text-2xl sm:text-3xl font-medium tracking-tight leading-tight',
              ORGANIC_SURFACES.textPrimary
            )}
          >
            Master records table
          </h1>
          <p className={cx('mt-1 text-sm', ORGANIC_SURFACES.textMuted)}>
            Clinical registry, inpatient encounters, attending physicians, and claim tracking
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="solid"
            intent="primary"
            size="sm"
            rounded="full"
            leftIcon={<Plus size={15} strokeWidth={1.75} />}
            onClick={() => setShowNewModal(true)}
          >
            New encounter
          </Button>
        </div>
      </div>

      <Breadcrumb
        items={[
          { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
          { label: 'Clinical operations' },
          { label: 'Records table' },
        ]}
      />

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {stats.map((st) => {
          const Icon = st.icon;
          return (
            <Card key={st.label} padding="p-4 sm:p-5" innerClassName="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className={cx('text-xs font-medium', ORGANIC_SURFACES.textMuted)}>{st.label}</span>
                <div className={cx('text-2xl font-medium tracking-tight tabular-nums mt-1', ORGANIC_SURFACES.textPrimary)}>
                  {st.value}
                </div>
                <span className={cx('text-xs font-medium mt-1 inline-block', st.subClass)}>{st.sub}</span>
              </div>
              <div className={cx('w-10 h-10 rounded-xl border flex items-center justify-center shrink-0', st.iconBox)}>
                <Icon size={18} strokeWidth={1.5} />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Main Table Container Card */}
      <Card padding="p-0" className="overflow-hidden">
        {/* Table Toolbar */}
        <div className={cx('p-4 sm:p-5 border-b space-y-3.5', ORGANIC_SURFACES.hairline)}>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="w-full lg:w-80">
              <Input
                type="search"
                size="sm"
                clearable
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by patient, ID, diagnosis..."
              />
            </div>

            {/* Department Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
              {departmentFilters.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => {
                    setSelectedDept(dept);
                    setCurrentPage(1);
                  }}
                  className={cx(
                    'px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap transition duration-150 cursor-pointer',
                    selectedDept === dept
                      ? 'bg-primary text-white border-primary shadow-sm shadow-primary/30'
                      : 'bg-white/45 dark:bg-white/5 border-white/70 dark:border-white/15 text-stone-600 dark:text-stone-300 hover:bg-white/75 dark:hover:bg-white/10'
                  )}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Status Filter Pills */}
          <div className={cx('flex items-center gap-1.5 pt-3 border-t overflow-x-auto scrollbar-none', ORGANIC_SURFACES.hairline)}>
            <span className={cx('text-xs font-medium me-1 shrink-0', ORGANIC_SURFACES.textMuted)}>
              Status:
            </span>
            {STATUS_FILTERS.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => {
                  setSelectedStatus(st);
                  setCurrentPage(1);
                }}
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

        {/* Master Table */}
        <Table
          columns={columns}
          data={paginatedData}
          rowKey="id"
          emptyMessage="No clinical encounters matched your search."
        />

        {/* Pagination Footer */}
        <div
          className={cx(
            'px-4 sm:px-5 py-3.5 border-t flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs',
            ORGANIC_SURFACES.hairline,
            ORGANIC_SURFACES.textMuted
          )}
        >
          <div className="tabular-nums">
            Showing{' '}
            <span className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>
              {(safeCurrentPage - 1) * pageSize + (paginatedData.length ? 1 : 0)}
            </span>{' '}
            to{' '}
            <span className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>
              {Math.min(safeCurrentPage * pageSize, filteredData.length)}
            </span>{' '}
            of{' '}
            <span className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>
              {filteredData.length}
            </span>{' '}
            records
          </div>

          <Pagination
            total={filteredData.length}
            pageSize={pageSize}
            page={safeCurrentPage}
            onChange={setCurrentPage}
            variant="pill"
            color="primary"
            size="sm"
          />
        </div>
      </Card>

      {/* New Encounter Modal */}
      <Modal
        open={showNewModal}
        onClose={() => setShowNewModal(false)}
        title="Log new clinical encounter"
        description="Add a new inpatient or outpatient encounter record to the master registry."
        size="md"
        color="primary"
        primaryAction={{
          label: 'Save encounter',
          onClick: handleCreateEncounter,
        }}
        secondaryAction={{
          label: 'Cancel',
          onClick: () => setShowNewModal(false),
        }}
      >
        <form onSubmit={handleCreateEncounter} className="space-y-3.5 pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Input
              label="Patient full name"
              required
              value={newEncounter.patientName}
              onChange={(e) => setNewEncounter((prev) => ({ ...prev, patientName: e.target.value }))}
              placeholder="e.g. Clara Oswald"
            />
            <Input
              label="Age / Gender"
              value={newEncounter.ageGender}
              onChange={(e) => setNewEncounter((prev) => ({ ...prev, ageGender: e.target.value }))}
              placeholder="e.g. 45y / Female"
            />
          </div>

          <Input
            label="Primary diagnosis"
            required
            value={newEncounter.diagnosis}
            onChange={(e) => setNewEncounter((prev) => ({ ...prev, diagnosis: e.target.value }))}
            placeholder="e.g. Acute Coronary Evaluation"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Input
              type="select"
              label="Department"
              value={newEncounter.department}
              onChange={(e) => setNewEncounter((prev) => ({ ...prev, department: e.target.value }))}
              options={departmentFilters.filter((d) => d !== 'All')}
            />
            <Input
              label="Attending physician"
              value={newEncounter.physician}
              onChange={(e) => setNewEncounter((prev) => ({ ...prev, physician: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <Input
              type="select"
              label="Acuity"
              value={newEncounter.acuity}
              onChange={(e) => setNewEncounter((prev) => ({ ...prev, acuity: e.target.value }))}
              options={['Critical', 'High', 'Moderate', 'Normal']}
            />
            <Input
              type="select"
              label="Status"
              value={newEncounter.status}
              onChange={(e) => setNewEncounter((prev) => ({ ...prev, status: e.target.value }))}
              options={STATUS_FILTERS.filter((s) => s !== 'All')}
            />
            <Input
              label="Est. billing"
              value={newEncounter.billedAmount}
              onChange={(e) => setNewEncounter((prev) => ({ ...prev, billedAmount: e.target.value }))}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default TablesPage;
