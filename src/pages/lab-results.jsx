import { useState, useMemo } from 'react';
import {
  Home,
  Plus,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  ChevronRight,
  Printer,
  ArrowLeft,
} from 'lucide-react';
import Card from '../components/ui/card';
import Badges from '../components/ui/badges';
import Breadcrumb from '../components/ui/breadcrumbs';
import Modal from '../components/ui/modals';
import Button from '../components/ui/buttons';
import Input from '../components/ui/input';
import { toast } from '../context/toast-context';
import labResultsConfig from '../mockdata/lab-results.json';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../lib/ui-helpers';

const { categoryFilters, labOrdersData: initialLabOrders } = labResultsConfig;

const LabResultsPage = () => {
  const [ordersList, setOrdersList] = useState(initialLabOrders);
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All Categories');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedOrderId, setSelectedOrderId] = useState('LAB-9041');
  const [mobileTab, setMobileTab] = useState('roster');
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [newOrder, setNewOrder] = useState({
    patient: '',
    testName: 'Comprehensive Metabolic Panel (CMP)',
    category: 'Biochemistry',
    wardBed: 'Emergency Ward',
    doctor: 'Dr. Arthur Pendelton',
    priority: 'Routine',
  });

  const filteredOrders = useMemo(() => {
    const q = search.toLowerCase();
    return ordersList.filter((order) => {
      const matchSearch =
        order.testName.toLowerCase().includes(q) ||
        order.id.toLowerCase().includes(q) ||
        order.patient.toLowerCase().includes(q) ||
        order.patientId.toLowerCase().includes(q) ||
        order.doctor.toLowerCase().includes(q);

      const matchCat = selectedCat === 'All Categories' || order.category === selectedCat;
      const matchStatus = selectedStatus === 'All' || order.status === selectedStatus;

      return matchSearch && matchCat && matchStatus;
    });
  }, [ordersList, search, selectedCat, selectedStatus]);

  const activeOrder = useMemo(
    () =>
      filteredOrders.find((o) => o.id === selectedOrderId) ||
      filteredOrders[0] ||
      ordersList[0],
    [filteredOrders, selectedOrderId, ordersList]
  );

  const kpiMetrics = useMemo(() => {
    const total = ordersList.length;
    const critical = ordersList.filter((o) => o.status === 'Critical Alert').length;
    const processing = ordersList.filter((o) => o.status === 'Processing').length;
    const completed = ordersList.filter((o) => o.status === 'Completed').length;
    return { total, critical, processing, completed };
  }, [ordersList]);

  const handlePushEhr = (order) => {
    toast.success(`Lab panel ${order.id} results pushed to EHR chart for ${order.patient}.`, {
      title: 'EHR chart updated',
    });
  };

  const handlePrintLabel = (order) => {
    toast.info(`Barcode specimen label dispatched for ${order.id} (${order.specimen}).`, {
      title: 'Specimen label printed',
    });
  };

  const handleCreateOrder = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!newOrder.patient.trim()) {
      toast.error('Please specify the patient name.');
      return;
    }

    const newId = `LAB-${Math.floor(9050 + Math.random() * 900)}`;
    const createdOrder = {
      id: newId,
      testName: newOrder.testName,
      category: newOrder.category,
      patient: newOrder.patient.trim(),
      patientId: `P-${Math.floor(10900 + Math.random() * 500)}`,
      wardBed: newOrder.wardBed || 'General Inpatient',
      doctor: newOrder.doctor || 'Dr. Arthur Pendelton',
      collectedAt: 'Just now',
      specimen: newOrder.category === 'Radiology' ? 'Radiological Scan' : 'Venous Blood',
      resultSummary: 'Specimen queued for automated diagnostic panel',
      status: newOrder.priority === 'Critical' ? 'Critical Alert' : 'Processing',
      badgeColor: newOrder.priority === 'Critical' ? 'danger' : 'info',
      parameters: [
        { name: 'Initial Panel Screen', value: 'Processing', ref: 'Pending Analyzer', flag: 'Normal' },
      ],
    };

    setOrdersList((prev) => [createdOrder, ...prev]);
    setSelectedOrderId(newId);
    setShowOrderModal(false);
    setNewOrder({
      patient: '',
      testName: 'Comprehensive Metabolic Panel (CMP)',
      category: 'Biochemistry',
      wardBed: 'Emergency Ward',
      doctor: 'Dr. Arthur Pendelton',
      priority: 'Routine',
    });
    setMobileTab('inspector');
    toast.success(`Diagnostic order ${newId} registered and sent to automated track.`, {
      title: 'Lab order created',
    });
  };

  const kpiCards = [
    {
      label: 'Daily specimens',
      value: `${kpiMetrics.total * 38} processed`,
      sub: '+14.2% daily throughput',
      subClass: 'text-primary-700 dark:text-primary-300',
      icon: Activity,
      box: 'bg-primary/15 border-primary/25 text-primary-700 dark:text-primary-300',
    },
    {
      label: 'Critical flags',
      value: `${kpiMetrics.critical} urgent alerts`,
      sub: 'Immediate physician callback',
      subClass: 'text-rose-600 dark:text-rose-400',
      icon: AlertTriangle,
      box: 'bg-rose-500/15 border-rose-500/25 text-rose-700 dark:text-rose-300',
    },
    {
      label: 'Active in analyzer',
      value: `${kpiMetrics.processing} tests`,
      sub: 'Robotic track automation',
      subClass: 'text-cyan-600 dark:text-cyan-400',
      icon: Clock,
      box: 'bg-cyan-500/15 border-cyan-500/25 text-cyan-700 dark:text-cyan-300',
    },
    {
      label: 'Avg turnaround time',
      value: '48 mins',
      sub: 'STAT target under 60m',
      subClass: 'text-emerald-600 dark:text-emerald-400',
      icon: CheckCircle2,
      box: 'bg-emerald-500/15 border-emerald-500/25 text-emerald-700 dark:text-emerald-300',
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
            Laboratory diagnostics &amp; pathology
          </h1>
          <p className={cx('mt-1 text-sm', ORGANIC_SURFACES.textMuted)}>
            Automated blood chemistry panels, microbiology cultures, radiological scans, and biopsy reports
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            variant="solid"
            intent="primary"
            size="sm"
            rounded="full"
            leftIcon={<Plus size={15} strokeWidth={1.75} />}
            onClick={() => setShowOrderModal(true)}
          >
            Order lab panel
          </Button>
        </div>
      </div>

      <Breadcrumb
        items={[
          { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
          { label: 'Hospital operations' },
          { label: 'Lab diagnostics' },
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

      {/* Filter & Search Bar */}
      <Card padding="p-4" innerClassName="space-y-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          <div className="w-full lg:w-80 shrink-0">
            <Input
              type="search"
              size="sm"
              clearable
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by test, order ID, patient..."
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            <span className={cx('text-xs font-medium me-1 shrink-0', ORGANIC_SURFACES.textMuted)}>
              Status:
            </span>
            {['All', 'Critical Alert', 'Abnormal', 'Completed', 'Processing'].map((st) => (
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
          {categoryFilters.map((cat) => (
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
      </Card>

      {/* Mobile/Tablet Segmented View Switcher */}
      <div
        className={cx(
          'flex items-center lg:hidden p-1 rounded-full border backdrop-blur-xl',
          ORGANIC_SURFACES.raised,
          ORGANIC_SURFACES.hairlineStrong,
          ORGANIC_SURFACES.glassRim
        )}
      >
        <button
          type="button"
          onClick={() => setMobileTab('roster')}
          className={cx(
            'flex-1 py-2 rounded-full text-xs font-medium transition duration-150 cursor-pointer text-center',
            mobileTab === 'roster'
              ? 'bg-primary text-white shadow-sm shadow-primary/30'
              : ORGANIC_SURFACES.textSecondary
          )}
        >
          Diagnostic roster ({filteredOrders.length})
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('inspector')}
          className={cx(
            'flex-1 py-2 rounded-full text-xs font-medium transition duration-150 cursor-pointer text-center inline-flex items-center justify-center gap-1.5',
            mobileTab === 'inspector'
              ? 'bg-primary text-white shadow-sm shadow-primary/30'
              : ORGANIC_SURFACES.textSecondary
          )}
        >
          <span>Result inspector</span>
          {activeOrder && <span className={cx(FONT_MONO, 'text-xs opacity-80')}>#{activeOrder.id}</span>}
        </button>
      </div>

      {/* Main Two-Column Viewport: Orders Roster + Sticky Result Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Orders Roster (7 cols) */}
        <div className={cx(mobileTab === 'roster' ? 'block' : 'hidden', 'lg:block lg:col-span-7 space-y-3')}>
          {filteredOrders.map((order) => {
            const isSelected = order.id === activeOrder?.id;

            return (
              <Card
                key={order.id}
                padding="p-4"
                onClick={() => {
                  setSelectedOrderId(order.id);
                  setMobileTab('inspector');
                }}
                className={cx(
                  'cursor-pointer transition duration-150 hover:border-primary/50',
                  isSelected && 'ring-2 ring-primary/40 border-primary bg-primary/10'
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={cx(FONT_MONO, 'text-xs shrink-0', ORGANIC_SURFACES.textMuted)}>
                        {order.id}
                      </span>
                      <Badges color={order.badgeColor} variant="soft" size="sm" rounded="pill" className="shrink-0">
                        {order.status}
                      </Badges>
                      <span className={cx('text-xs truncate', ORGANIC_SURFACES.textMuted)}>
                        · {order.category}
                      </span>
                    </div>

                    <h2 className={cx('text-sm font-medium truncate', ORGANIC_SURFACES.textPrimary)} title={order.testName}>
                      {order.testName}
                    </h2>

                    <div className={cx('text-xs flex flex-wrap items-center gap-x-2.5 gap-y-0.5', ORGANIC_SURFACES.textMuted)}>
                      <span className={cx('font-medium truncate', ORGANIC_SURFACES.textSecondary)}>
                        {order.patient}
                      </span>
                      <span className={FONT_MONO}>{order.patientId}</span>
                      <span className="truncate">{order.wardBed}</span>
                    </div>

                    <div className="text-xs text-primary-700 dark:text-primary-300 font-medium pt-0.5 truncate">
                      {order.resultSummary}
                    </div>
                  </div>

                  <div className="text-end shrink-0 flex flex-col items-end justify-between self-stretch">
                    <span className={cx(FONT_MONO, 'text-xs', ORGANIC_SURFACES.textMuted)}>{order.collectedAt}</span>
                    <ChevronRight
                      size={16}
                      strokeWidth={1.5}
                      className={cx(
                        'rtl:rotate-180 transition-transform',
                        isSelected ? 'text-primary translate-x-0.5' : ORGANIC_SURFACES.textMuted
                      )}
                    />
                  </div>
                </div>
              </Card>
            );
          })}

          {filteredOrders.length === 0 && (
            <Card padding="p-10" className={cx('text-center text-sm', ORGANIC_SURFACES.textMuted)}>
              No laboratory diagnostic orders match your current filters.
            </Card>
          )}
        </div>

        {/* Right Column: Sticky Parameter Inspector (5 cols) */}
        <div className={cx(mobileTab === 'inspector' ? 'block' : 'hidden', 'lg:block lg:col-span-5 lg:sticky lg:top-20')}>
          {activeOrder ? (
            <Card padding="p-4 sm:p-5" innerClassName="space-y-4">
              <button
                type="button"
                onClick={() => setMobileTab('roster')}
                className="lg:hidden text-xs text-primary font-medium hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft size={14} strokeWidth={1.5} className="rtl:rotate-180" />
                <span>Back to orders roster</span>
              </button>

              {/* Inspector Header */}
              <div className={cx('pb-3.5 border-b', ORGANIC_SURFACES.hairline)}>
                <div className="flex items-center justify-between mb-1.5 gap-2">
                  <span className={cx(FONT_MONO, 'text-xs shrink-0', ORGANIC_SURFACES.textMuted)}>
                    {activeOrder.id}
                  </span>
                  <Badges color={activeOrder.badgeColor} variant="solid" size="sm" rounded="pill" className="shrink-0">
                    {activeOrder.status}
                  </Badges>
                </div>

                <h3 className={cx(FONT_DISPLAY, 'text-base font-medium truncate', ORGANIC_SURFACES.textPrimary)} title={activeOrder.testName}>
                  {activeOrder.testName}
                </h3>
                <p className={cx('text-xs mt-0.5 truncate', ORGANIC_SURFACES.textMuted)}>
                  Category: {activeOrder.category} · Specimen: {activeOrder.specimen}
                </p>
              </div>

              {/* Patient & Doctor Context */}
              <div
                className={cx(
                  'grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-2xl border text-xs',
                  ORGANIC_SURFACES.raised,
                  ORGANIC_SURFACES.hairline
                )}
              >
                <div className="min-w-0">
                  <span className={cx('block text-xs', ORGANIC_SURFACES.textMuted)}>Patient subject</span>
                  <span className={cx('font-medium mt-0.5 block truncate', ORGANIC_SURFACES.textPrimary)} title={activeOrder.patient}>
                    {activeOrder.patient}
                  </span>
                  <span className={cx('text-xs truncate block', ORGANIC_SURFACES.textMuted)}>{activeOrder.wardBed}</span>
                </div>
                <div className="min-w-0">
                  <span className={cx('block text-xs', ORGANIC_SURFACES.textMuted)}>Ordering physician</span>
                  <span className={cx('font-medium mt-0.5 block truncate', ORGANIC_SURFACES.textPrimary)} title={activeOrder.doctor}>
                    {activeOrder.doctor}
                  </span>
                  <span className={cx(FONT_MONO, 'text-xs truncate block', ORGANIC_SURFACES.textMuted)}>
                    {activeOrder.collectedAt}
                  </span>
                </div>
              </div>

              {/* Parameter Breakdown */}
              <div className="space-y-1.5">
                <div className={cx('flex items-center justify-between text-xs font-medium px-1', ORGANIC_SURFACES.textMuted)}>
                  <span>Assay / Analyte</span>
                  <span>Value &amp; Reference</span>
                </div>

                <div className={cx('divide-y divide-stone-200/70 dark:divide-white/10 border rounded-2xl overflow-hidden text-xs', ORGANIC_SURFACES.hairline)}>
                  {activeOrder.parameters.map((param, idx) => {
                    const isHigh = param.flag === 'High';
                    const isLow = param.flag === 'Low';

                    return (
                      <div
                        key={idx}
                        className={cx(
                          'p-3 flex items-center justify-between gap-3',
                          isHigh
                            ? 'bg-rose-500/10'
                            : isLow
                              ? 'bg-amber-500/10'
                              : ORGANIC_SURFACES.raised
                        )}
                      >
                        <div className="min-w-0 flex-1">
                          <span className={cx('font-medium block truncate', ORGANIC_SURFACES.textPrimary)}>
                            {param.name}
                          </span>
                          <span className={cx(FONT_MONO, 'text-xs truncate block', ORGANIC_SURFACES.textMuted)}>
                            Ref: {param.ref}
                          </span>
                        </div>

                        <div className="text-end shrink-0">
                          <span
                            className={cx(
                              FONT_MONO,
                              'font-medium block text-xs tabular-nums',
                              isHigh
                                ? 'text-rose-600 dark:text-rose-400'
                                : isLow
                                  ? 'text-amber-600 dark:text-amber-400'
                                  : ORGANIC_SURFACES.textPrimary
                            )}
                          >
                            {param.value}
                          </span>
                          <span
                            className={cx(
                              'text-xs font-medium',
                              isHigh
                                ? 'text-rose-600 dark:text-rose-400'
                                : isLow
                                  ? 'text-amber-600 dark:text-amber-400'
                                  : 'text-emerald-600 dark:text-emerald-400'
                            )}
                          >
                            {param.flag}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <Button
                  intent="primary"
                  variant="solid"
                  size="sm"
                  rounded="full"
                  leftIcon={<FileText size={14} strokeWidth={1.5} />}
                  onClick={() => handlePushEhr(activeOrder)}
                  className="flex-1"
                >
                  Push to EHR chart
                </Button>
                <Button
                  variant="glass"
                  color="secondary"
                  size="sm"
                  rounded="full"
                  leftIcon={<Printer size={14} strokeWidth={1.5} />}
                  onClick={() => handlePrintLabel(activeOrder)}
                >
                  Print label
                </Button>
              </div>
            </Card>
          ) : null}
        </div>
      </div>

      {/* Order Diagnostic Lab Panel Modal */}
      <Modal
        open={showOrderModal}
        onClose={() => setShowOrderModal(false)}
        title="Requisition diagnostic laboratory panel"
        description="Dispatch automated specimen collection and laboratory analyzer profile."
        size="md"
        color="primary"
        primaryAction={{
          label: 'Create lab order',
          onClick: handleCreateOrder,
        }}
        secondaryAction={{
          label: 'Cancel',
          onClick: () => setShowOrderModal(false),
        }}
      >
        <form onSubmit={handleCreateOrder} className="space-y-3.5 pt-1">
          <Input
            label="Patient full name"
            required
            value={newOrder.patient}
            onChange={(e) => setNewOrder((prev) => ({ ...prev, patient: e.target.value }))}
            placeholder="e.g. Eleanor Vance"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Input
              type="select"
              label="Diagnostic category"
              value={newOrder.category}
              onChange={(e) => setNewOrder((prev) => ({ ...prev, category: e.target.value }))}
              options={categoryFilters.filter((c) => c !== 'All Categories')}
            />
            <Input
              type="select"
              label="Clinical priority"
              value={newOrder.priority}
              onChange={(e) => setNewOrder((prev) => ({ ...prev, priority: e.target.value }))}
              options={[
                { label: 'Routine (Standard turnaround)', value: 'Routine' },
                { label: 'Urgent (< 2 hrs)', value: 'Urgent' },
                { label: 'STAT emergency (< 30 mins)', value: 'Critical' },
              ]}
            />
          </div>

          <Input
            label="Test panel selection"
            required
            value={newOrder.testName}
            onChange={(e) => setNewOrder((prev) => ({ ...prev, testName: e.target.value }))}
            placeholder="e.g. Complete Blood Count (CBC) w/ Differential"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Input
              label="Ward / Inpatient bed"
              value={newOrder.wardBed}
              onChange={(e) => setNewOrder((prev) => ({ ...prev, wardBed: e.target.value }))}
              placeholder="e.g. ICU · Bed 04"
            />
            <Input
              label="Ordering attending doctor"
              value={newOrder.doctor}
              onChange={(e) => setNewOrder((prev) => ({ ...prev, doctor: e.target.value }))}
              placeholder="e.g. Dr. Arthur Pendelton"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default LabResultsPage;
