import { useState, useMemo } from 'react';
import {
  Home,
  Plus,
  Activity,
  AlertTriangle,
  Clock,
  Package,
  Shield,
  Printer,
  Check,
} from 'lucide-react';
import Card from '../components/ui/card';
import Badges from '../components/ui/badges';
import Breadcrumb from '../components/ui/breadcrumbs';
import Progress from '../components/ui/progress-bars';
import Modal from '../components/ui/modals';
import Input from '../components/ui/input';
import Button from '../components/ui/buttons';
import Table from '../components/ui/table';
import pharmacyConfig from '../mockdata/pharmacy.json';
import { toast } from '../context/toast-context';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../lib/ui-helpers';

const { prescriptionsData, inventoryData, categories } = pharmacyConfig;

const PharmacyPage = () => {
  const [activeTab, setActiveTab] = useState('dispensary');
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All Categories');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [prescriptions, setPrescriptions] = useState(prescriptionsData);
  const [printedId, setPrintedId] = useState(null);
  const [showNewRxModal, setShowNewRxModal] = useState(false);
  const [newRx, setNewRx] = useState({
    medication: '',
    patient: '',
    patientId: '',
    wardBed: '',
    doctor: 'Dr. Arthur Pendelton',
    dosage: '',
    route: 'Oral (PO)',
    schedule: 'Once Daily (qHS)',
    form: 'Oral Tablet',
    category: 'Cardiovascular',
    isControlled: false,
  });

  const handleVerify = (id) => {
    setPrescriptions((prev) =>
      prev.map((rx) =>
        rx.id === id ? { ...rx, status: 'In Preparation', statusColor: 'info' } : rx
      )
    );
    toast.info(`Prescription ${id} passed pharmacist verification and is queued for prep.`, {
      title: 'Prescription verified',
    });
  };

  const handleDispense = (id) => {
    setPrescriptions((prev) =>
      prev.map((rx) =>
        rx.id === id ? { ...rx, status: 'Dispensed', statusColor: 'success' } : rx
      )
    );
    toast.success(`Prescription ${id} dispensed and sealed for ward delivery cart.`, {
      title: 'Medication dispensed',
    });
  };

  const handlePrint = (id) => {
    setPrintedId(id);
    toast.info(`Generating label and administration barcode for ${id}...`, {
      title: 'Pharmacy print job',
    });
    setTimeout(() => setPrintedId(null), 2500);
  };

  const handleCreateRx = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!newRx.medication.trim() || !newRx.patient.trim()) {
      toast.error('Please enter medication name and patient.');
      return;
    }
    const newEntry = {
      id: `RX-${Math.floor(7050 + Math.random() * 900)}`,
      medication: newRx.medication.trim(),
      form: newRx.form || 'Oral Tablet',
      category: newRx.category,
      patient: newRx.patient.trim(),
      patientId: newRx.patientId || `P-${Math.floor(10000 + Math.random() * 9000)}`,
      wardBed: newRx.wardBed || 'General Ward · Bed 01',
      doctor: newRx.doctor,
      dosage: newRx.dosage || 'Standard Dose',
      schedule: newRx.schedule,
      route: newRx.route,
      orderedAt: 'Just now',
      status: 'Verification',
      statusColor: 'warning',
      isControlled: newRx.isControlled,
    };
    setPrescriptions((prev) => [newEntry, ...prev]);
    toast.success(`New order ${newEntry.id} logged for ${newEntry.patient} (${newEntry.wardBed}).`, {
      title: 'Order created',
    });
    setShowNewRxModal(false);
    setNewRx({
      medication: '',
      patient: '',
      patientId: '',
      wardBed: '',
      doctor: 'Dr. Arthur Pendelton',
      dosage: '',
      route: 'Oral (PO)',
      schedule: 'Once Daily (qHS)',
      form: 'Oral Tablet',
      category: 'Cardiovascular',
      isControlled: false,
    });
  };

  const filteredPrescriptions = useMemo(() => {
    const q = search.toLowerCase();
    return prescriptions.filter((item) => {
      const matchSearch =
        item.medication.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.patient.toLowerCase().includes(q) ||
        item.patientId.toLowerCase().includes(q) ||
        item.doctor.toLowerCase().includes(q);

      const matchCat = selectedCat === 'All Categories' || item.category === selectedCat;
      const matchStatus = selectedStatus === 'All' || item.status === selectedStatus;

      return matchSearch && matchCat && matchStatus;
    });
  }, [prescriptions, search, selectedCat, selectedStatus]);

  const filteredInventory = useMemo(() => {
    const q = search.toLowerCase();
    return inventoryData.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.ndc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [search]);

  const inventoryColumns = [
    {
      key: 'name',
      title: 'Medication name',
      render: (val) => (
        <span className={cx('font-medium whitespace-nowrap', ORGANIC_SURFACES.textPrimary)}>
          {val}
        </span>
      ),
    },
    {
      key: 'ndc',
      title: 'NDC code',
      render: (val) => (
        <span className={cx(FONT_MONO, 'text-xs whitespace-nowrap', ORGANIC_SURFACES.textMuted)}>
          {val}
        </span>
      ),
    },
    {
      key: 'category',
      title: 'Category',
      render: (val) => (
        <span
          className={cx(
            'px-2.5 py-0.5 rounded-full text-xs border whitespace-nowrap',
            ORGANIC_SURFACES.raised,
            ORGANIC_SURFACES.hairline,
            ORGANIC_SURFACES.textSecondary
          )}
        >
          {val}
        </span>
      ),
    },
    {
      key: 'form',
      title: 'Packaging form',
      render: (val) => <span className={cx('text-xs whitespace-nowrap', ORGANIC_SURFACES.textMuted)}>{val}</span>,
    },
    {
      key: 'stock',
      title: 'Stock quantity',
      render: (val) => (
        <span className={cx(FONT_MONO, 'font-medium tabular-nums whitespace-nowrap', ORGANIC_SURFACES.textPrimary)}>
          {val.toLocaleString()} units
        </span>
      ),
    },
    {
      key: 'level',
      title: 'Par level',
      render: (_, item) => (
        <div className="w-28 sm:w-36 space-y-1">
          <Progress
            value={item.level}
            color={item.level < 30 ? 'danger' : item.level < 50 ? 'warning' : 'primary'}
            size="xs"
            rounded="pill"
          />
          <span className={cx(FONT_MONO, 'text-xs block tabular-nums', ORGANIC_SURFACES.textMuted)}>
            Par: {item.min}
          </span>
        </div>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      align: 'right',
      render: (val) => (
        <Badges
          color={val === 'Low Stock' ? 'danger' : val === 'Audited' ? 'info' : 'success'}
          variant="soft"
          size="sm"
          rounded="pill"
        >
          {val}
        </Badges>
      ),
    },
  ];

  const kpiCards = [
    {
      label: 'Daily orders fulfilled',
      value: '482 Rx',
      sub: '99.8% verification accuracy',
      subClass: 'text-primary-700 dark:text-primary-300',
      icon: Activity,
      box: 'bg-primary/15 border-primary/25 text-primary-700 dark:text-primary-300',
    },
    {
      label: 'In prep & review',
      value: '28 orders',
      sub: 'Robotic carousels active',
      subClass: 'text-cyan-600 dark:text-cyan-400',
      icon: Clock,
      box: 'bg-cyan-500/15 border-cyan-500/25 text-cyan-700 dark:text-cyan-300',
    },
    {
      label: 'Low stock triggers',
      value: '6 items',
      sub: 'Automated supplier reorder',
      subClass: 'text-amber-600 dark:text-amber-400',
      icon: AlertTriangle,
      box: 'bg-amber-500/15 border-amber-500/25 text-amber-700 dark:text-amber-300',
    },
    {
      label: 'Controlled substance vault',
      value: '100% audited',
      sub: 'Biometric dual-sign lock',
      subClass: 'text-emerald-600 dark:text-emerald-400',
      icon: Shield,
      box: 'bg-emerald-500/15 border-emerald-500/25 text-emerald-700 dark:text-emerald-300',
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
            Hospital pharmacy &amp; dispensary
          </h1>
          <p className={cx('mt-1 text-sm', ORGANIC_SURFACES.textMuted)}>
            Formulary inventory, inpatient verification queues, controlled vault logs, and e-prescriptions
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            variant="glass"
            color="secondary"
            size="sm"
            rounded="full"
            leftIcon={<Package size={15} strokeWidth={1.5} />}
            onClick={() => setActiveTab('inventory')}
          >
            Formulary vault
          </Button>
          <Button
            variant="solid"
            intent="primary"
            size="sm"
            rounded="full"
            leftIcon={<Plus size={15} strokeWidth={1.75} />}
            onClick={() => setShowNewRxModal(true)}
          >
            New inpatient Rx
          </Button>
        </div>
      </div>

      <Breadcrumb
        items={[
          { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
          { label: 'Hospital operations' },
          { label: 'Pharmacy & meds' },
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

      {/* Frosted Segmented Mode Tabs + Search Filter Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div
          className={cx(
            'inline-flex items-center gap-1 p-1 rounded-full border backdrop-blur-xl w-fit max-w-full overflow-x-auto scrollbar-none',
            ORGANIC_SURFACES.raised,
            ORGANIC_SURFACES.hairlineStrong,
            ORGANIC_SURFACES.glassRim
          )}
        >
          {[
            { id: 'dispensary', label: `Dispensary queue (${filteredPrescriptions.length})` },
            { id: 'inventory', label: `Formulary vault (${filteredInventory.length})` },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cx(
                  'px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition duration-150 cursor-pointer',
                  active
                    ? 'bg-primary text-white shadow-sm shadow-primary/30'
                    : 'text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="w-full md:w-80">
          <Input
            id="pharmacy-search"
            type="search"
            size="sm"
            placeholder="Search medication, Rx#, patient, NDC..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            clearable
          />
        </div>
      </div>

      {activeTab === 'dispensary' && (
        <Card padding="p-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={cx(
                    'px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap shrink-0 transition duration-150 cursor-pointer',
                    selectedCat === cat
                      ? 'bg-primary text-white border-primary shadow-sm shadow-primary/30'
                      : 'bg-white/45 dark:bg-white/5 border-white/70 dark:border-white/15 text-stone-600 dark:text-stone-300 hover:bg-white/75 dark:hover:bg-white/10'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
              <span className={cx('text-xs font-medium me-1 shrink-0', ORGANIC_SURFACES.textMuted)}>
                Status:
              </span>
              {['All', 'Dispensed', 'In Preparation', 'Verification'].map((st) => (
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
        </Card>
      )}

      {/* Tab 1: Active Inpatient Dispensary */}
      {activeTab === 'dispensary' && (
        <div className="space-y-3.5">
          {filteredPrescriptions.map((rx) => (
            <Card key={rx.id} padding="p-4 sm:p-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Medication & Rx Info */}
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={cx(FONT_MONO, 'text-xs font-medium shrink-0', ORGANIC_SURFACES.textMuted)}>
                      {rx.id}
                    </span>
                    <Badges color={rx.statusColor} variant="soft" size="sm" rounded="pill">
                      {rx.status}
                    </Badges>
                    {rx.isControlled && (
                      <Badges color="danger" variant="solid" size="sm" rounded="pill">
                        Controlled C-II
                      </Badges>
                    )}
                    <span className={cx('text-xs truncate', ORGANIC_SURFACES.textMuted)}>· {rx.category}</span>
                  </div>

                  <h2 className={cx('text-sm font-medium truncate', ORGANIC_SURFACES.textPrimary)}>
                    {rx.medication}
                  </h2>

                  <div className={cx('text-xs flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5', ORGANIC_SURFACES.textMuted)}>
                    <span className={cx('font-medium', ORGANIC_SURFACES.textSecondary)}>{rx.dosage}</span>
                    <span>Route: {rx.route}</span>
                    <span>Schedule: {rx.schedule}</span>
                    <span>Form: {rx.form}</span>
                  </div>
                </div>

                {/* Patient & Prescriber Context */}
                <div
                  className={cx(
                    'grid grid-cols-2 gap-3 w-full lg:w-72 shrink-0 p-3 rounded-2xl border text-xs',
                    ORGANIC_SURFACES.raised,
                    ORGANIC_SURFACES.hairline
                  )}
                >
                  <div className="min-w-0">
                    <span className={cx('block text-xs', ORGANIC_SURFACES.textMuted)}>Patient</span>
                    <span className={cx('font-medium mt-0.5 block truncate', ORGANIC_SURFACES.textPrimary)}>
                      {rx.patient}
                    </span>
                    <span className={cx('text-xs block truncate', ORGANIC_SURFACES.textMuted)}>{rx.wardBed}</span>
                  </div>
                  <div className="min-w-0">
                    <span className={cx('block text-xs', ORGANIC_SURFACES.textMuted)}>Physician</span>
                    <span className={cx('font-medium mt-0.5 block truncate', ORGANIC_SURFACES.textPrimary)}>
                      {rx.doctor}
                    </span>
                    <span className={cx(FONT_MONO, 'text-xs block truncate', ORGANIC_SURFACES.textMuted)}>
                      {rx.orderedAt}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0">
                  {rx.status === 'Verification' ? (
                    <Button
                      intent="warning"
                      variant="solid"
                      size="sm"
                      rounded="full"
                      leftIcon={<Check size={14} strokeWidth={1.75} />}
                      onClick={() => handleVerify(rx.id)}
                    >
                      Verify Rx
                    </Button>
                  ) : rx.status === 'In Preparation' ? (
                    <Button
                      intent="primary"
                      variant="solid"
                      size="sm"
                      rounded="full"
                      leftIcon={<Package size={14} strokeWidth={1.5} />}
                      onClick={() => handleDispense(rx.id)}
                    >
                      Dispense to ward
                    </Button>
                  ) : (
                    <Button
                      variant="glass"
                      color={printedId === rx.id ? 'success' : 'secondary'}
                      size="sm"
                      rounded="full"
                      leftIcon={
                        printedId === rx.id ? (
                          <Check size={14} strokeWidth={1.75} />
                        ) : (
                          <Printer size={14} strokeWidth={1.5} />
                        )
                      }
                      onClick={() => handlePrint(rx.id)}
                    >
                      {printedId === rx.id ? 'Printed' : 'Print label'}
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}

          {filteredPrescriptions.length === 0 && (
            <Card padding="p-10" className={cx('text-center text-sm', ORGANIC_SURFACES.textMuted)}>
              No prescriptions match your selected filters.
            </Card>
          )}
        </div>
      )}

      {/* Tab 2: Formulary Vault & Inventory */}
      {activeTab === 'inventory' && (
        <Card padding="p-0" className="overflow-hidden">
          <Table
            columns={inventoryColumns}
            data={filteredInventory}
            rowKey="ndc"
            emptyMessage="No formulary items match your search."
          />
        </Card>
      )}

      {/* New Inpatient Rx Modal */}
      <Modal
        open={showNewRxModal}
        onClose={() => setShowNewRxModal(false)}
        title="Issue inpatient e-prescription"
        description="Formulary orders queue directly to central dispensary."
        size="md"
        color="primary"
        primaryAction={{
          label: 'Issue Rx order',
          onClick: handleCreateRx,
        }}
        secondaryAction={{
          label: 'Cancel',
          onClick: () => setShowNewRxModal(false),
        }}
      >
        <form onSubmit={handleCreateRx} className="space-y-3.5 pt-1">
          <Input
            id="rx-medication"
            label="Medication name & strength"
            required
            placeholder="e.g. Amoxicillin / Clavulanate 875mg"
            size="sm"
            value={newRx.medication}
            onChange={(e) => setNewRx({ ...newRx, medication: e.target.value })}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Input
              id="rx-patient"
              label="Patient name"
              required
              placeholder="e.g. Liam Foster"
              size="sm"
              value={newRx.patient}
              onChange={(e) => setNewRx({ ...newRx, patient: e.target.value })}
            />
            <Input
              id="rx-ward-bed"
              label="Ward & bed"
              placeholder="e.g. ICU · Bed 04"
              size="sm"
              value={newRx.wardBed}
              onChange={(e) => setNewRx({ ...newRx, wardBed: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <Input
              id="rx-dosage"
              label="Dosage"
              placeholder="e.g. 500mg"
              size="sm"
              value={newRx.dosage}
              onChange={(e) => setNewRx({ ...newRx, dosage: e.target.value })}
            />
            <Input
              id="rx-route"
              label="Route"
              type="select"
              size="sm"
              value={newRx.route}
              onChange={(e) => setNewRx({ ...newRx, route: e.target.value })}
              options={[
                'Oral (PO)',
                'IV Infusion',
                'IV Push',
                'Subcutaneous',
                'Inhalation (Neb)',
                'Transdermal',
              ]}
            />
            <Input
              id="rx-category"
              label="Category"
              type="select"
              size="sm"
              value={newRx.category}
              onChange={(e) => setNewRx({ ...newRx, category: e.target.value })}
              options={[
                'Cardiovascular',
                'Antibiotics',
                'Analgesics & Sedatives',
                'Emergency Meds',
                'Respiratory',
              ]}
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="controlledCheck"
              checked={newRx.isControlled}
              onChange={(e) => setNewRx({ ...newRx, isControlled: e.target.checked })}
              className="rounded border-stone-300 dark:border-white/20 text-primary focus:ring-primary cursor-pointer"
            />
            <label htmlFor="controlledCheck" className={cx('text-xs font-medium cursor-pointer', ORGANIC_SURFACES.textSecondary)}>
              Controlled substance (requires DEA / dual sign-off)
            </label>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default PharmacyPage;
