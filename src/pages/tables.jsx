import React, { useState, useMemo } from 'react';
import Card from '../components/ui/card';
import Table from '../components/ui/table';
import Badges from '../components/ui/badges';
import Breadcrumb from '../components/ui/breadcrumbs';
import Modal from '../components/ui/modals';
import { toast } from '../context/toast-context';
import tablesConfig from '../mokdata/tables.json';
import { downloadCsv } from '../utils/exportfile';
import { FiHome, FiSearch, FiDownload, FiPlus, FiChevronLeft, FiChevronRight, FiCheckCircle, FiClock, FiAlertCircle, FiActivity } from 'react-icons/fi';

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
      const matchSearch =
        item.patientName.toLowerCase().includes(search.toLowerCase()) ||
        item.patientId.toLowerCase().includes(search.toLowerCase()) ||
        item.diagnosis.toLowerCase().includes(search.toLowerCase()) ||
        item.physician.toLowerCase().includes(search.toLowerCase()) ||
        item.id.toLowerCase().includes(search.toLowerCase());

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

  const handleExportCsv = () => {
    if (filteredData.length === 0) {
      toast.warning('No encounter records match the current filter to export.');
      return;
    }

    const headers = [
      'Encounter ID',
      'Patient Name',
      'Patient ID',
      'Age/Gender',
      'Diagnosis',
      'Department',
      'Ward/Bed',
      'Physician',
      'Admission Date',
      'LOS',
      'Acuity',
      'Status',
      'Billed Amount',
      'Claim Status',
    ];
    const rows = filteredData.map((r) => [
      r.id,
      r.patientName,
      r.patientId,
      r.ageGender,
      r.diagnosis,
      r.department,
      r.wardBed,
      r.physician,
      r.admissionDate,
      r.los,
      r.acuity,
      r.status,
      r.billedAmount,
      r.claimStatus,
    ]);
    downloadCsv('carepulse-clinical-encounters.csv', headers, rows);

    toast.success(`Exported ${filteredData.length} encounter records to CSV.`, {
      title: 'CSV Export Complete',
    });
  };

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
      title: 'Encounter Logged',
    });
  };

  const columns = [
    {
      key: 'patient',
      title: 'Patient Record',
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center shrink-0 border border-primary/20">
            {row.patientName
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </div>
          <div>
            <div className="font-semibold text-gray-900 dark:text-white leading-tight">
              {row.patientName}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              {row.patientId} · {row.ageGender}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'diagnosis',
      title: 'Clinical Encounter',
      render: (_, row) => (
        <div>
          <div className="font-medium text-gray-900 dark:text-white text-xs">
            {row.diagnosis}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            {row.wardBed}
          </div>
        </div>
      ),
    },
    {
      key: 'physician',
      title: 'Attending Physician',
      render: (_, row) => (
        <div>
          <div className="font-medium text-gray-900 dark:text-white text-xs">
            {row.physician}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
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
          <div className="text-xs text-gray-900 dark:text-white font-medium">
            {row.admissionDate}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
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
      title: 'Insurance Claim',
      align: 'right',
      render: (_, row) => (
        <div className="text-end">
          <div className="font-semibold text-gray-900 dark:text-white text-xs">
            {row.billedAmount}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            {row.claimStatus}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="p-3.5 sm:p-5 lg:p-6 space-y-4 sm:space-y-6 max-w-full overflow-hidden">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
            Hospital Master Records Table
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            Comprehensive clinical registry, inpatient encounters, attending physicians, and insurance status
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 text-xs font-semibold transition-all shadow-xs cursor-pointer"
          >
            <FiDownload className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => setShowNewModal(true)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary/90 transition-all shadow-sm shadow-primary/25 cursor-pointer"
          >
            <FiPlus className="w-3.5 h-3.5" />
            <span>New Encounter</span>
          </button>
        </div>
      </div>

      <Breadcrumb
        items={[
          { label: 'Home', href: '/', icon: <FiHome className="w-3.5 h-3.5" /> },
          { label: 'Clinical Operations' },
          { label: 'Records Table' },
        ]}
      />

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center justify-between p-4">
          <div>
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Total Encounters</span>
            <div className="text-xl font-bold text-gray-900 dark:text-white mt-0.5">{encountersList.length}</div>
            <span className="text-xs text-emerald-500 font-semibold">+8.4% this month</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20">
            <FiActivity className="w-5 h-5" />
          </div>
        </Card>

        <Card className="flex items-center justify-between p-4">
          <div>
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Active Treatment</span>
            <div className="text-xl font-bold text-gray-900 dark:text-white mt-0.5">
              {encountersList.filter((e) => e.status === 'In Treatment' || e.status === 'Admitted').length}
            </div>
            <span className="text-xs text-cyan-500 font-semibold">Active inpatient care</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center shrink-0 border border-cyan-500/20">
            <FiClock className="w-5 h-5" />
          </div>
        </Card>

        <Card className="flex items-center justify-between p-4">
          <div>
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Discharged</span>
            <div className="text-xl font-bold text-gray-900 dark:text-white mt-0.5">
              {encountersList.filter((e) => e.status === 'Discharged').length}
            </div>
            <span className="text-xs text-emerald-500 font-semibold">100% beds sanitized</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0 border border-emerald-500/20">
            <FiCheckCircle className="w-5 h-5" />
          </div>
        </Card>

        <Card className="flex items-center justify-between p-4">
          <div>
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Claims In Review</span>
            <div className="text-xl font-bold text-gray-900 dark:text-white mt-0.5">
              {encountersList.filter((e) => e.claimStatus !== 'Approved').length}
            </div>
            <span className="text-xs text-amber-500 font-semibold">Avg 3.2 days turnaround</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/20">
            <FiAlertCircle className="w-5 h-5" />
          </div>
        </Card>
      </div>

      {/* Main Table Container Card */}
      <Card className="p-0 overflow-hidden">
        {/* Table Toolbar */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-800 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Search Box */}
            <div className="relative w-full sm:w-80">
              <FiSearch className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by patient, ID, diagnosis..."
                className="w-full ps-9 pe-3.5 py-2 text-xs rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>

            {/* Department Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              {departmentFilters.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => {
                    setSelectedDept(dept);
                    setCurrentPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    selectedDept === dept
                      ? 'bg-primary text-white shadow-xs'
                      : 'bg-gray-100 dark:bg-gray-800/80 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Status Filter Pills */}
          <div className="flex items-center gap-1.5 pt-2 border-t border-gray-100 dark:border-gray-800/80 overflow-x-auto scrollbar-none">
            <span className="text-xs text-gray-400 font-semibold me-1 shrink-0">Status:</span>
            {STATUS_FILTERS.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => {
                  setSelectedStatus(st);
                  setCurrentPage(1);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  selectedStatus === st
                    ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow-xs'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800/60'
                }`}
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
        <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-gray-500 dark:text-gray-400">
          <div>
            Showing <span className="font-semibold text-gray-900 dark:text-white">{(safeCurrentPage - 1) * pageSize + (paginatedData.length ? 1 : 0)}</span> to{' '}
            <span className="font-semibold text-gray-900 dark:text-white">{Math.min(safeCurrentPage * pageSize, filteredData.length)}</span> of{' '}
            <span className="font-semibold text-gray-900 dark:text-white">{filteredData.length}</span> records
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous page"
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={safeCurrentPage <= 1}
              className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer"
            >
              <FiChevronLeft className="w-4 h-4 rtl:rotate-180" />
            </button>

            <span className="px-2 font-medium">
              Page {safeCurrentPage} of {totalPages}
            </span>

            <button
              type="button"
              aria-label="Next page"
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={safeCurrentPage >= totalPages}
              className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer"
            >
              <FiChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </Card>

      {/* New Encounter Modal */}
      <Modal
        open={showNewModal}
        onClose={() => setShowNewModal(false)}
        title="Log New Clinical Encounter"
        description="Add a new inpatient or outpatient encounter record to the master registry."
        size="md"
        color="primary"
        primaryAction={{
          label: 'Save Encounter',
          onClick: handleCreateEncounter,
        }}
        secondaryAction={{
          label: 'Cancel',
          onClick: () => setShowNewModal(false),
        }}
      >
        <form onSubmit={handleCreateEncounter} className="space-y-3 text-xs pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">
                Patient Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={newEncounter.patientName}
                onChange={(e) => setNewEncounter((prev) => ({ ...prev, patientName: e.target.value }))}
                placeholder="e.g. Clara Oswald"
                className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">
                Age / Gender
              </label>
              <input
                type="text"
                value={newEncounter.ageGender}
                onChange={(e) => setNewEncounter((prev) => ({ ...prev, ageGender: e.target.value }))}
                placeholder="e.g. 45y / Female"
                className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">
              Primary Diagnosis <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={newEncounter.diagnosis}
              onChange={(e) => setNewEncounter((prev) => ({ ...prev, diagnosis: e.target.value }))}
              placeholder="e.g. Acute Coronary Evaluation"
              className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">
                Department
              </label>
              <select
                value={newEncounter.department}
                onChange={(e) => setNewEncounter((prev) => ({ ...prev, department: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white"
              >
                {departmentFilters.filter((d) => d !== 'All').map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">
                Attending Physician
              </label>
              <input
                type="text"
                value={newEncounter.physician}
                onChange={(e) => setNewEncounter((prev) => ({ ...prev, physician: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">Acuity</label>
              <select
                value={newEncounter.acuity}
                onChange={(e) => setNewEncounter((prev) => ({ ...prev, acuity: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white"
              >
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Moderate">Moderate</option>
                <option value="Normal">Normal</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
              <select
                value={newEncounter.status}
                onChange={(e) => setNewEncounter((prev) => ({ ...prev, status: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white"
              >
                {STATUS_FILTERS.filter((s) => s !== 'All').map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">Est. Billing</label>
              <input
                type="text"
                value={newEncounter.billedAmount}
                onChange={(e) => setNewEncounter((prev) => ({ ...prev, billedAmount: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white font-mono"
              />
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default TablesPage;
