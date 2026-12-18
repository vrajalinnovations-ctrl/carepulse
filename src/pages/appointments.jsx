import { useState, useMemo } from 'react';
import {
  Home,
  Clock,
  Plus,
  Video,
  MapPin,
  Calendar,
  CheckCircle2,
} from 'lucide-react';
import Card from '../components/ui/card';
import Badges from '../components/ui/badges';
import Breadcrumb from '../components/ui/breadcrumbs';
import Modal from '../components/ui/modals';
import Button from '../components/ui/buttons';
import Input from '../components/ui/input';
import { toast } from '../context/toast-context';
import appointmentsData from '../mockdata/appointments.json';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../lib/ui-helpers';

const { appointments: initialAppointments } = appointmentsData;

const STATUS_BADGE_MAP = {
  Confirmed: 'info',
  'Checked In': 'teal',
  'In Consultation': 'success',
  Completed: 'secondary',
  Rescheduled: 'warning',
};

const FILTER_TABS = ['All', 'In-Person', 'Telehealth', 'Cardiology', 'Neurology'];

const INITIAL_BOOK_DATA = {
  patient: '',
  doctor: 'Dr. Sarah Mitchell',
  department: 'Cardiology',
  time: '10:00 AM',
  type: 'Consultation & Review',
  mode: 'In-Person',
  room: 'Consult Suite 2A',
};

export const Appointments = () => {
  const [appointmentsList, setAppointmentsList] = useState(initialAppointments);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState(initialAppointments[0]?.id || null);
  const [showBookModal, setShowBookModal] = useState(false);
  const [selectedManageApt, setSelectedManageApt] = useState(null);
  const [bookData, setBookData] = useState(INITIAL_BOOK_DATA);

  const handleBookSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!bookData.patient.trim()) {
      toast.error('Please specify patient name for the consultation.');
      return;
    }

    const newId = `APT-${Math.floor(810 + Math.random() * 80)}`;
    const newPatientId = `P-${Math.floor(1180 + Math.random() * 80)}`;
    const createdApt = {
      id: newId,
      time: bookData.time,
      patient: bookData.patient.trim(),
      patientId: newPatientId,
      doctor: bookData.doctor,
      department: bookData.department,
      type: bookData.type,
      mode: bookData.mode,
      room: bookData.mode === 'Telehealth' ? 'Virtual Clinic Room 2' : bookData.room,
      status: 'Confirmed',
      statusColor: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/30',
    };

    setAppointmentsList((prev) => [createdApt, ...prev]);
    setSelectedId(createdApt.id);
    setShowBookModal(false);
    setBookData(INITIAL_BOOK_DATA);
    toast.success(
      `Appointment ${newId} booked for ${createdApt.patient} with ${createdApt.doctor}.`,
      { title: 'Consultation scheduled' }
    );
  };

  const handleUpdateStatus = (aptId, newStatus, newColor) => {
    setAppointmentsList((prev) =>
      prev.map((apt) =>
        apt.id === aptId
          ? { ...apt, status: newStatus, statusColor: newColor }
          : apt
      )
    );
    setSelectedManageApt(null);
    toast.success(`Appointment ${aptId} status updated to: ${newStatus}.`, {
      title: 'Status updated',
    });
  };

  const filteredAppointments = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return appointmentsList.filter((apt) => {
      const matchesFilter =
        selectedFilter === 'All' ||
        (selectedFilter === 'In-Person' && apt.mode === 'In-Person') ||
        (selectedFilter === 'Telehealth' && apt.mode === 'Telehealth') ||
        (selectedFilter === 'Cardiology' && apt.department === 'Cardiology') ||
        (selectedFilter === 'Neurology' && apt.department === 'Neurology');

      const matchesSearch =
        apt.patient.toLowerCase().includes(query) ||
        apt.doctor.toLowerCase().includes(query) ||
        apt.id.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [appointmentsList, selectedFilter, searchQuery]);

  const activeSpotlight = useMemo(
    () =>
      filteredAppointments.find((a) => a.id === selectedId) ||
      filteredAppointments[0] ||
      null,
    [filteredAppointments, selectedId]
  );

  const stats = useMemo(() => {
    const total = appointmentsList.length;
    const completed = appointmentsList.filter((a) => a.status === 'Completed').length;
    const inProgress = appointmentsList.filter(
      (a) => a.status === 'In Consultation' || a.status === 'Checked In'
    ).length;
    const telehealth = appointmentsList.filter((a) => a.mode === 'Telehealth').length;
    const inPerson = appointmentsList.filter((a) => a.mode === 'In-Person').length;
    const diagnostic = appointmentsList.filter((a) => a.mode === 'Diagnostic Lab').length;
    return { total, completed, inProgress, telehealth, inPerson, diagnostic };
  }, [appointmentsList]);

  const kpiCards = [
    {
      label: 'Total schedule',
      value: `${stats.total} Slots`,
      sub: 'Daily clinic flow',
      subClass: 'text-primary',
      icon: Calendar,
      iconTone: 'bg-primary/10 text-primary border-primary/20',
    },
    {
      label: 'In consultation',
      value: `${stats.inProgress} Active`,
      sub: 'Checked-in & rooms',
      subClass: 'text-teal-600 dark:text-teal-400',
      icon: Clock,
      iconTone: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20',
    },
    {
      label: 'Completed visits',
      value: `${stats.completed} Closed`,
      sub: 'Notes signed off',
      subClass: 'text-emerald-600 dark:text-emerald-400',
      icon: CheckCircle2,
      iconTone: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    },
    {
      label: 'Telehealth slots',
      value: `${stats.telehealth} Virtual`,
      sub: 'HD video consultation',
      subClass: 'text-violet-600 dark:text-violet-400',
      icon: Video,
      iconTone: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
    },
  ];

  const statusActions = [
    {
      label: 'Check In',
      status: 'Checked In',
      color: 'teal',
      badgeClass: 'bg-teal-500/15 text-teal-600 dark:text-teal-400 border-teal-500/30',
    },
    {
      label: 'Start Consult',
      status: 'In Consultation',
      color: 'success',
      badgeClass: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    },
    {
      label: 'Completed',
      status: 'Completed',
      color: 'secondary',
      badgeClass: 'bg-stone-500/15 text-stone-600 dark:text-stone-400 border-stone-500/30',
    },
    {
      label: 'Reschedule',
      status: 'Rescheduled',
      color: 'warning',
      badgeClass: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
    },
  ];

  return (
    <div className="px-4 sm:px-5 lg:px-6 pt-4 sm:pt-5 pb-6 space-y-5 max-w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className={cx('text-xl sm:text-2xl font-semibold tracking-tight', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
              Clinical appointments &amp; schedule
            </h1>
            <Badges variant="soft" color="primary" rounded="pill" size="sm">
              {filteredAppointments.length} Queued encounters
            </Badges>
          </div>
          <p className={cx('mt-1 text-xs sm:text-sm', ORGANIC_SURFACES.textSecondary)}>
            Outpatient consultations, diagnostic referrals, telehealth streams, and specialist availability
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto shrink-0">
          <Button
            color="primary"
            size="sm"
            rounded="full"
            leftIcon={<Plus className="w-3.5 h-3.5" />}
            onClick={() => setShowBookModal(true)}
            className="flex-1 sm:flex-initial"
          >
            Book appointment
          </Button>
        </div>
      </div>

      <Breadcrumb
        items={[
          { label: 'Home', href: '/', icon: <Home className="w-3.5 h-3.5" /> },
          { label: 'Hospital Operations' },
          { label: 'Appointments' },
        ]}
      />

      {/* KPI Cards */}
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

      {/* Main 12-Col Split: Agenda Queue + Encounter Spotlight */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: Filters + Agenda List */}
        <div className="xl:col-span-8 space-y-4">
          <Card padding="p-4" innerClassName="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <Input
                type="search"
                size="sm"
                variant="outline"
                clearable
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by patient, physician, or appointment ID..."
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0 scrollbar-none shrink-0">
              {FILTER_TABS.map((tab) => {
                const active = selectedFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedFilter(tab)}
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
                    {tab}
                  </button>
                );
              })}
            </div>
          </Card>

          <div className="space-y-3">
            {filteredAppointments.map((apt) => {
              const isSelected = activeSpotlight?.id === apt.id;
              const timeParts = apt.time.split(' ');
              return (
                <Card
                  key={apt.id}
                  hover
                  padding="p-4"
                  onClick={() => setSelectedId(apt.id)}
                  className={cx(
                    'cursor-pointer transition duration-150',
                    isSelected && 'ring-2 ring-primary/40'
                  )}
                  innerClassName="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4"
                >
                  <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                    <div className={cx('w-16 p-2 rounded-2xl border text-center shrink-0', ORGANIC_SURFACES.raised)}>
                      <Clock className="mx-auto text-primary mb-1 w-3.5 h-3.5" />
                      <span className={cx('text-xs font-semibold tabular-nums block', FONT_MONO, ORGANIC_SURFACES.textPrimary)}>
                        {timeParts[0]}
                      </span>
                      <span className={cx('text-xs uppercase block', ORGANIC_SURFACES.textMuted)}>
                        {timeParts[1] || ''}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className={cx('font-semibold text-sm truncate', ORGANIC_SURFACES.textPrimary)} title={apt.patient}>
                          {apt.patient}
                        </h3>
                        <span className={cx('text-xs tabular-nums shrink-0', FONT_MONO, ORGANIC_SURFACES.textMuted)}>
                          ({apt.patientId})
                        </span>
                        <span className={cx('text-xs px-2 py-0.5 rounded-full border shrink-0', FONT_MONO, ORGANIC_SURFACES.raised, ORGANIC_SURFACES.textMuted)}>
                          {apt.id}
                        </span>
                      </div>

                      <p className={cx('text-xs truncate', ORGANIC_SURFACES.textSecondary)}>
                        <strong className={ORGANIC_SURFACES.textPrimary}>{apt.type}</strong> with {apt.doctor} ({apt.department})
                      </p>

                      <div className={cx('flex items-center gap-2 text-xs flex-wrap', ORGANIC_SURFACES.textMuted)}>
                        <span className="inline-flex items-center gap-1 truncate">
                          {apt.mode === 'Telehealth' ? (
                            <Video className="text-violet-500 w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span className="truncate">{apt.room}</span>
                        </span>
                        <span>·</span>
                        <span className="text-primary font-medium shrink-0">{apt.mode}</span>
                      </div>
                    </div>
                  </div>

                  <div className={cx('flex items-center justify-between sm:justify-end gap-2.5 w-full sm:w-auto pt-2.5 sm:pt-0 border-t sm:border-t-0 shrink-0', ORGANIC_SURFACES.hairline)}>
                    <Badges
                      variant="soft"
                      rounded="pill"
                      size="sm"
                      color={STATUS_BADGE_MAP[apt.status] || 'primary'}
                    >
                      {apt.status}
                    </Badges>
                    <Button
                      size="xs"
                      color="primary"
                      rounded="full"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedManageApt(apt);
                      }}
                    >
                      Manage
                    </Button>
                  </div>
                </Card>
              );
            })}

            {filteredAppointments.length === 0 && (
              <Card padding="p-10" innerClassName="text-center">
                <p className={cx('text-sm', ORGANIC_SURFACES.textMuted)}>
                  No clinical appointments match your selected filter or search criteria.
                </p>
              </Card>
            )}
          </div>
        </div>

        {/* Right: Encounter Spotlight & Clinic Mix */}
        <div className="xl:col-span-4 space-y-4">
          <Card padding="p-5" innerClassName="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className={cx('text-sm font-semibold', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
                Selected encounter
              </h2>
              {activeSpotlight && (
                <Badges
                  variant="soft"
                  rounded="pill"
                  size="sm"
                  color={STATUS_BADGE_MAP[activeSpotlight.status] || 'primary'}
                >
                  {activeSpotlight.status}
                </Badges>
              )}
            </div>

            {activeSpotlight ? (
              <>
                <div className={cx('p-3.5 rounded-2xl border space-y-1.5', ORGANIC_SURFACES.raised)}>
                  <div className="flex items-center justify-between gap-2">
                    <span className={cx('font-semibold text-sm truncate', ORGANIC_SURFACES.textPrimary)}>
                      {activeSpotlight.patient}
                    </span>
                    <span className={cx('text-xs font-semibold text-primary tabular-nums shrink-0', FONT_MONO)}>
                      {activeSpotlight.time}
                    </span>
                  </div>
                  <p className={cx('text-xs', ORGANIC_SURFACES.textSecondary)}>
                    {activeSpotlight.type}
                  </p>
                  <div className={cx('flex items-center justify-between text-xs pt-1 border-t', ORGANIC_SURFACES.hairline, ORGANIC_SURFACES.textMuted)}>
                    <span>{activeSpotlight.doctor}</span>
                    <span>{activeSpotlight.room}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className={cx('text-xs font-medium block', ORGANIC_SURFACES.textMuted)}>
                    Quick status transition
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {statusActions.map((action) => (
                      <Button
                        key={action.status}
                        size="xs"
                        variant="soft"
                        color={action.color}
                        rounded="full"
                        onClick={() =>
                          handleUpdateStatus(activeSpotlight.id, action.status, action.badgeClass)
                        }
                      >
                        {action.label}
                      </Button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <p className={cx('text-xs', ORGANIC_SURFACES.textMuted)}>
                Select an appointment slot from the agenda to inspect room readiness and update status.
              </p>
            )}
          </Card>

          <Card padding="p-5" innerClassName="space-y-3">
            <h2 className={cx('text-sm font-semibold', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
              Clinic modality mix
            </h2>
            <div className="space-y-2 text-xs">
              {[
                { label: 'In-Person suites', count: stats.inPerson, tone: 'text-primary' },
                { label: 'Telehealth rooms', count: stats.telehealth, tone: 'text-violet-600 dark:text-violet-400' },
                { label: 'Diagnostic labs', count: stats.diagnostic, tone: 'text-teal-600 dark:text-teal-400' },
              ].map((row) => (
                <div
                  key={row.label}
                  className={cx('flex items-center justify-between px-3 py-2.5 rounded-2xl border', ORGANIC_SURFACES.raised)}
                >
                  <span className={ORGANIC_SURFACES.textSecondary}>{row.label}</span>
                  <span className={cx('font-semibold tabular-nums', FONT_MONO, row.tone)}>
                    {row.count} slots
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Book Consultation Modal */}
      <Modal
        open={showBookModal}
        onClose={() => setShowBookModal(false)}
        title="Schedule clinical consultation"
        description="Reserve a consultation slot, specialist physician, or virtual clinic room"
        size="md"
        color="primary"
        variant="glass"
        primaryAction={{
          label: 'Confirm booking',
          onClick: handleBookSubmit,
        }}
        secondaryAction={{
          label: 'Cancel',
          variant: 'outline',
          onClick: () => setShowBookModal(false),
        }}
      >
        <form onSubmit={handleBookSubmit} className="space-y-4 pt-1">
          <Input
            label="Patient name"
            required
            size="sm"
            variant="outline"
            value={bookData.patient}
            onChange={(e) => setBookData((prev) => ({ ...prev, patient: e.target.value }))}
            placeholder="e.g. Samuel Bennett"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Attending specialist"
              type="select"
              size="sm"
              variant="outline"
              value={bookData.doctor}
              onChange={(e) => setBookData((prev) => ({ ...prev, doctor: e.target.value }))}
              options={[
                'Dr. Sarah Mitchell',
                'Dr. Julian Thorne',
                'Dr. Emily Watson',
                'Dr. David Park',
                'Dr. Priya Patel',
              ]}
            />
            <Input
              label="Department"
              type="select"
              size="sm"
              variant="outline"
              value={bookData.department}
              onChange={(e) => setBookData((prev) => ({ ...prev, department: e.target.value }))}
              options={['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'General Surgery']}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Consultation time"
              type="select"
              size="sm"
              variant="outline"
              value={bookData.time}
              onChange={(e) => setBookData((prev) => ({ ...prev, time: e.target.value }))}
              options={['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM']}
            />
            <Input
              label="Consultation mode"
              type="select"
              size="sm"
              variant="outline"
              value={bookData.mode}
              onChange={(e) => setBookData((prev) => ({ ...prev, mode: e.target.value }))}
              options={['In-Person', 'Telehealth', 'Diagnostic Lab']}
            />
          </div>
        </form>
      </Modal>

      {/* Manage Appointment Status Modal */}
      {selectedManageApt && (
        <Modal
          open={Boolean(selectedManageApt)}
          onClose={() => setSelectedManageApt(null)}
          title={`Manage appointment · ${selectedManageApt.id}`}
          description={`Patient: ${selectedManageApt.patient} (${selectedManageApt.patientId})`}
          size="md"
          color="primary"
          variant="glass"
          primaryAction={{
            label: 'Close record',
            onClick: () => setSelectedManageApt(null),
          }}
        >
          <div className="space-y-4 text-xs pt-1">
            <div className={cx('p-3.5 rounded-2xl border space-y-1.5', ORGANIC_SURFACES.raised)}>
              <div className="flex items-center justify-between gap-2">
                <span className={cx('font-semibold text-sm', ORGANIC_SURFACES.textPrimary)}>
                  {selectedManageApt.type}
                </span>
                <span className={cx('text-primary font-semibold tabular-nums', FONT_MONO)}>
                  {selectedManageApt.time}
                </span>
              </div>
              <p className={ORGANIC_SURFACES.textSecondary}>
                Attending: <strong className={ORGANIC_SURFACES.textPrimary}>{selectedManageApt.doctor}</strong> ({selectedManageApt.department})
              </p>
              <div className={cx('flex items-center gap-2 pt-0.5', ORGANIC_SURFACES.textMuted)}>
                <span>Location: {selectedManageApt.room}</span>
                <span>·</span>
                <span>Mode: {selectedManageApt.mode}</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className={cx('font-semibold block', ORGANIC_SURFACES.textPrimary)}>
                Update appointment status
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {statusActions.map((action) => (
                  <Button
                    key={action.status}
                    size="xs"
                    variant="soft"
                    color={action.color}
                    rounded="full"
                    onClick={() =>
                      handleUpdateStatus(selectedManageApt.id, action.status, action.badgeClass)
                    }
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Appointments;
