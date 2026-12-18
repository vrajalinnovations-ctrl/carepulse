import { useState, useMemo } from 'react';
import {
  Home,
  Plus,
  Phone,
  Mail,
  Calendar,
  Users,
  Activity,
  Clock,
  CheckCircle2,
  Shield,
} from 'lucide-react';
import Card from '../components/ui/card';
import Badges from '../components/ui/badges';
import Breadcrumb from '../components/ui/breadcrumbs';
import Avatar from '../components/ui/avatars';
import Modal from '../components/ui/modals';
import Button from '../components/ui/buttons';
import Input from '../components/ui/input';
import { toast } from '../context/toast-context';
import avatar1 from '../assets/user/1.png';
import avatar2 from '../assets/user/2.png';
import avatar3 from '../assets/user/3.png';
import avatar4 from '../assets/user/4.png';
import avatar5 from '../assets/user/5.png';
import avatar6 from '../assets/user/6.png';
import staffData from '../mockdata/staff.json';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../lib/ui-helpers';

const avatarMap = {
  'avatar-1': avatar1,
  'avatar-2': avatar2,
  'avatar-3': avatar3,
  'avatar-4': avatar4,
  'avatar-5': avatar5,
  'avatar-6': avatar6,
  'avatar-7': avatar1,
  'avatar-8': avatar2,
};

const initialStaffMembers = staffData.staffMembers.map((doc) => ({
  ...doc,
  avatar: avatarMap[doc.avatarId] || avatar1,
}));

const { departments } = staffData;

const StaffPage = () => {
  const [staffList, setStaffList] = useState(initialStaffMembers);
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [pagedDoctors, setPagedDoctors] = useState({});
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const [newStaff, setNewStaff] = useState({
    name: '',
    role: '',
    department: 'Cardiology',
    room: '',
    phone: '',
    specialties: '',
  });

  const handlePageDoctor = (doc) => {
    setPagedDoctors((prev) => ({ ...prev, [doc.id]: true }));
    toast.info(`Radio pager alert broadcasted to ${doc.name} at ${doc.room}.`, {
      title: 'Physician radio paged',
    });
    setTimeout(() => {
      setPagedDoctors((prev) => ({ ...prev, [doc.id]: false }));
    }, 3000);
  };

  const handleAddStaffSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!newStaff.name.trim() || !newStaff.role.trim()) {
      toast.error('Please specify both the doctor name and clinical role.');
      return;
    }

    const created = {
      id: `DOC-${Math.floor(2050 + Math.random() * 900)}`,
      name: newStaff.name.trim(),
      role: newStaff.role.trim(),
      department: newStaff.department,
      avatarId: 'avatar-4',
      avatar: avatar4,
      status: 'On Duty',
      statusColor: 'success',
      experience: '5 yrs exp',
      patientsCount: Math.floor(Math.random() * 12) + 2,
      shift: '07:00 - 19:00',
      room: newStaff.room.trim() || 'General Care Ward',
      email: `${newStaff.name.toLowerCase().replace(/[^a-z]/g, '')}@pulsecare.health`,
      phone: newStaff.phone.trim() || '+1 (555) 234-9988',
      specialties: newStaff.specialties
        ? newStaff.specialties.split(',').map((s) => s.trim()).filter(Boolean)
        : ['General Clinical'],
    };

    setStaffList((prev) => [created, ...prev]);
    setShowAddModal(false);
    setNewStaff({
      name: '',
      role: '',
      department: 'Cardiology',
      room: '',
      phone: '',
      specialties: '',
    });
    toast.success(`${created.name} registered to ${created.department} department roster!`, {
      title: 'Staff member enrolled',
    });
  };

  const filteredStaff = useMemo(() => {
    const q = search.toLowerCase();
    return staffList.filter((doc) => {
      const matchSearch =
        doc.name.toLowerCase().includes(q) ||
        doc.role.toLowerCase().includes(q) ||
        doc.department.toLowerCase().includes(q) ||
        doc.id.toLowerCase().includes(q) ||
        doc.specialties.some((s) => s.toLowerCase().includes(q));

      const matchDept = selectedDept === 'All' || doc.department === selectedDept;
      const matchStatus = selectedStatus === 'All' || doc.status === selectedStatus;

      return matchSearch && matchDept && matchStatus;
    });
  }, [staffList, search, selectedDept, selectedStatus]);

  const kpiData = useMemo(() => {
    const total = staffList.length;
    const onDuty = staffList.filter((s) => s.status === 'On Duty').length;
    const inSurgery = staffList.filter((s) => s.status === 'In Surgery').length;
    const onCall = staffList.filter((s) => s.status === 'On Call').length;
    return { total, onDuty, inSurgery, onCall };
  }, [staffList]);

  const kpiCards = [
    {
      label: 'Total staff roster',
      value: `${kpiData.total} active`,
      sub: '+4 onboarding',
      subClass: 'text-emerald-600 dark:text-emerald-400',
      icon: Users,
      box: 'bg-primary/15 border-primary/25 text-primary-700 dark:text-primary-300',
    },
    {
      label: 'On shift now',
      value: `${kpiData.onDuty} staff`,
      sub: '100% floor coverage',
      subClass: 'text-cyan-600 dark:text-cyan-400',
      icon: CheckCircle2,
      box: 'bg-cyan-500/15 border-cyan-500/25 text-cyan-700 dark:text-cyan-300',
    },
    {
      label: 'In surgery / ICU',
      value: `${kpiData.inSurgery} specialists`,
      sub: '6 OR suites engaged',
      subClass: 'text-rose-600 dark:text-rose-400',
      icon: Activity,
      box: 'bg-rose-500/15 border-rose-500/25 text-rose-700 dark:text-rose-300',
    },
    {
      label: 'On call standby',
      value: `${kpiData.onCall} physicians`,
      sub: 'Response under 15m',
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
            Physicians &amp; medical staff
          </h1>
          <p className={cx('mt-1 text-sm', ORGANIC_SURFACES.textMuted)}>
            Roster of on-duty surgeons, attending physicians, resident doctors, and clinical specialists
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            variant="glass"
            color="secondary"
            size="sm"
            rounded="full"
            leftIcon={<Calendar size={15} strokeWidth={1.5} />}
            onClick={() => setShowScheduleModal(true)}
          >
            Shift schedule
          </Button>
          <Button
            variant="solid"
            intent="primary"
            size="sm"
            rounded="full"
            leftIcon={<Plus size={15} strokeWidth={1.75} />}
            onClick={() => setShowAddModal(true)}
          >
            Add staff member
          </Button>
        </div>
      </div>

      <Breadcrumb
        items={[
          { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
          { label: 'Hospital operations' },
          { label: 'Physicians & staff' },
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

      {/* Directory Filter Bar */}
      <Card padding="p-4" innerClassName="space-y-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          <div className="w-full lg:w-80 shrink-0">
            <Input
              type="search"
              size="sm"
              clearable
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by physician, specialty, ID..."
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            <span className={cx('text-xs font-medium me-1 shrink-0', ORGANIC_SURFACES.textMuted)}>
              Status:
            </span>
            {['All', 'On Duty', 'In Surgery', 'On Call', 'Off Duty'].map((st) => (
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
          {departments.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setSelectedDept(dept)}
              className={cx(
                'px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap shrink-0 transition duration-150 cursor-pointer',
                selectedDept === dept
                  ? 'bg-primary text-white border-primary shadow-sm shadow-primary/30'
                  : 'bg-white/45 dark:bg-white/5 border-white/70 dark:border-white/15 text-stone-600 dark:text-stone-300 hover:bg-white/75 dark:hover:bg-white/10'
              )}
            >
              {dept}
            </button>
          ))}
        </div>
      </Card>

      {/* Staff Profile Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-5">
        {filteredStaff.map((doc) => (
          <Card
            key={doc.id}
            padding="p-4 sm:p-5"
            className="h-full"
            innerClassName="flex flex-col justify-between gap-3.5 h-full"
          >
            <div className="space-y-3">
              {/* Status Badge & ID */}
              <div className="flex items-center justify-between gap-2">
                <Badges color={doc.statusColor} variant="soft" size="sm" rounded="pill">
                  <span className="inline-flex items-center gap-1.5">
                    {doc.status === 'On Duty' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    )}
                    {doc.status}
                  </span>
                </Badges>
                <span className={cx(FONT_MONO, 'text-xs shrink-0', ORGANIC_SURFACES.textMuted)}>{doc.id}</span>
              </div>

              {/* Profile Bio */}
              <div className="flex items-start gap-3 pt-0.5">
                <Avatar src={doc.avatar} name={doc.name} size="lg" rounded="full" className="shrink-0" />
                <div className="min-w-0 flex-1">
                  <h2 className={cx('text-sm font-medium truncate', ORGANIC_SURFACES.textPrimary)} title={doc.name}>
                    {doc.name}
                  </h2>
                  <p className="text-xs text-primary-700 dark:text-primary-300 font-medium truncate mt-0.5">
                    {doc.role}
                  </p>
                  <p className={cx('text-xs mt-0.5 truncate', ORGANIC_SURFACES.textMuted)}>
                    {doc.department} · {doc.experience}
                  </p>
                </div>
              </div>

              {/* Clinical Details */}
              <div
                className={cx(
                  'grid grid-cols-2 gap-2.5 p-3 rounded-2xl border text-xs',
                  ORGANIC_SURFACES.raised,
                  ORGANIC_SURFACES.hairline
                )}
              >
                <div className="min-w-0">
                  <span className={cx('block text-xs truncate', ORGANIC_SURFACES.textMuted)}>Patients</span>
                  <span className={cx(FONT_MONO, 'font-medium mt-0.5 block tabular-nums truncate', ORGANIC_SURFACES.textPrimary)}>
                    {doc.patientsCount} assigned
                  </span>
                </div>
                <div className="min-w-0">
                  <span className={cx('block text-xs truncate', ORGANIC_SURFACES.textMuted)}>Station</span>
                  <span className={cx('font-medium mt-0.5 block truncate', ORGANIC_SURFACES.textPrimary)} title={doc.room}>
                    {doc.room}
                  </span>
                </div>
              </div>

              {/* Specialties Pills */}
              <div className="flex flex-wrap gap-1.5">
                {doc.specialties.map((spec, i) => (
                  <span
                    key={i}
                    className={cx(
                      'px-2.5 py-0.5 rounded-full border text-xs truncate max-w-full',
                      ORGANIC_SURFACES.raised,
                      ORGANIC_SURFACES.hairline,
                      ORGANIC_SURFACES.textSecondary
                    )}
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Contact & Action Buttons */}
            <div className={cx('pt-3 border-t flex items-center justify-between gap-2', ORGANIC_SURFACES.hairline)}>
              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={`mailto:${doc.email}`}
                  title={doc.email}
                  aria-label={`Email ${doc.name}`}
                  className={cx(
                    'w-8 h-8 rounded-full border inline-flex items-center justify-center transition-colors',
                    ORGANIC_SURFACES.raised,
                    ORGANIC_SURFACES.hairline,
                    ORGANIC_SURFACES.textMuted,
                    'hover:text-primary hover:border-primary/40'
                  )}
                >
                  <Mail size={14} strokeWidth={1.5} />
                </a>
                <a
                  href={`tel:${doc.phone}`}
                  title={doc.phone}
                  aria-label={`Call ${doc.name}`}
                  className={cx(
                    'w-8 h-8 rounded-full border inline-flex items-center justify-center transition-colors',
                    ORGANIC_SURFACES.raised,
                    ORGANIC_SURFACES.hairline,
                    ORGANIC_SURFACES.textMuted,
                    'hover:text-primary hover:border-primary/40'
                  )}
                >
                  <Phone size={14} strokeWidth={1.5} />
                </a>
              </div>

              <Button
                variant={pagedDoctors[doc.id] ? 'solid' : 'soft'}
                color={pagedDoctors[doc.id] ? 'success' : 'primary'}
                size="xs"
                rounded="full"
                onClick={() => handlePageDoctor(doc)}
              >
                {pagedDoctors[doc.id] ? 'Paged' : 'Page doctor'}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filteredStaff.length === 0 && (
        <Card padding="p-10" className={cx('text-center text-sm', ORGANIC_SURFACES.textMuted)}>
          No medical staff members match your selected search or filter criteria.
        </Card>
      )}

      {/* Shift Schedule Modal */}
      <Modal
        open={showScheduleModal}
        onClose={() => setShowScheduleModal(false)}
        title="Clinical shift & rotation schedule"
        description="Daily operational duty rota across surgical suites, emergency bays, and inpatient wards."
        size="lg"
        color="primary"
        primaryAction={{
          label: 'Close rota',
          onClick: () => setShowScheduleModal(false),
        }}
      >
        <div className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className={cx('p-3.5 rounded-2xl border', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
              <span className={cx(FONT_MONO, 'font-medium text-emerald-600 dark:text-emerald-400 block')}>
                Day shift (07:00 - 15:00)
              </span>
              <p className={cx('font-medium text-sm mt-1', ORGANIC_SURFACES.textPrimary)}>32 physicians active</p>
              <p className={cx('mt-1 leading-relaxed', ORGANIC_SURFACES.textMuted)}>
                Chief surgical rotations, outpatient consultations, and morning ICU rounds.
              </p>
            </div>
            <div className={cx('p-3.5 rounded-2xl border', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
              <span className={cx(FONT_MONO, 'font-medium text-cyan-600 dark:text-cyan-400 block')}>
                Evening shift (15:00 - 23:00)
              </span>
              <p className={cx('font-medium text-sm mt-1', ORGANIC_SURFACES.textPrimary)}>28 staff members</p>
              <p className={cx('mt-1 leading-relaxed', ORGANIC_SURFACES.textMuted)}>
                Trauma admissions, urgent bedside procedures, and attending changeover.
              </p>
            </div>
            <div className={cx('p-3.5 rounded-2xl border', ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline)}>
              <span className={cx(FONT_MONO, 'font-medium text-violet-600 dark:text-violet-400 block')}>
                Night watch (23:00 - 07:00)
              </span>
              <p className={cx('font-medium text-sm mt-1', ORGANIC_SURFACES.textPrimary)}>14 emergency staff</p>
              <p className={cx('mt-1 leading-relaxed', ORGANIC_SURFACES.textMuted)}>
                Telemetry oversight, critical response, and Code Blue resuscitation teams.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-primary/10 border border-primary/25 flex flex-wrap items-center justify-between gap-3">
            <div className={cx('flex items-center gap-2', ORGANIC_SURFACES.textPrimary)}>
              <Shield size={16} strokeWidth={1.5} className="text-primary shrink-0" />
              <span>
                Trauma on-call backstop: <strong>Dr. Arthur Pendelton</strong> &amp; <strong>Dr. Elena Rostova</strong>
              </span>
            </div>
            <Badges color="primary" variant="soft" size="sm" rounded="pill">
              Priority pager active
            </Badges>
          </div>
        </div>
      </Modal>

      {/* Add Staff Member Modal */}
      <Modal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Enroll new medical staff member"
        description="Register a doctor or clinical specialist to the active hospital roster."
        size="md"
        color="primary"
        primaryAction={{
          label: 'Register staff',
          onClick: handleAddStaffSubmit,
        }}
        secondaryAction={{
          label: 'Cancel',
          onClick: () => setShowAddModal(false),
        }}
      >
        <form onSubmit={handleAddStaffSubmit} className="space-y-3.5 pt-1">
          <Input
            label="Physician full name"
            required
            value={newStaff.name}
            onChange={(e) => setNewStaff((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="e.g. Dr. Jonathan Vance, MD"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Input
              label="Clinical role"
              required
              value={newStaff.role}
              onChange={(e) => setNewStaff((prev) => ({ ...prev, role: e.target.value }))}
              placeholder="e.g. Attending Cardiologist"
            />
            <Input
              type="select"
              label="Department"
              value={newStaff.department}
              onChange={(e) => setNewStaff((prev) => ({ ...prev, department: e.target.value }))}
              options={departments.filter((d) => d !== 'All')}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Input
              label="Assigned station / room"
              value={newStaff.room}
              onChange={(e) => setNewStaff((prev) => ({ ...prev, room: e.target.value }))}
              placeholder="e.g. Wing B, Suite 402"
            />
            <Input
              label="Direct contact phone"
              value={newStaff.phone}
              onChange={(e) => setNewStaff((prev) => ({ ...prev, phone: e.target.value }))}
              placeholder="e.g. +1 (555) 345-6789"
              inputClassName={FONT_MONO}
            />
          </div>

          <Input
            label="Clinical specialties (comma-separated)"
            value={newStaff.specialties}
            onChange={(e) => setNewStaff((prev) => ({ ...prev, specialties: e.target.value }))}
            placeholder="e.g. Echocardiography, Valvular Disease"
          />
        </form>
      </Modal>
    </div>
  );
};

export default StaffPage;
