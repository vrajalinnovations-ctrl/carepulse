import {
  Home,
  Users,
  Bed,
  Star,
  ArrowRight,
  Check,
  X,
  Mail,
  Phone,
  Clock,
  Quote,
  Activity,
  ShieldCheck,
  AlertTriangle,
  Stethoscope,
} from 'lucide-react';
import Card from '../../components/ui/card';
import Button from '../../components/ui/buttons';
import Badges from '../../components/ui/badges';
import Breadcrumb from '../../components/ui/breadcrumbs';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../../lib/ui-helpers';
import img1 from '../../assets/card-img/img-1.jpg';
import img2 from '../../assets/card-img/img-2.jpg';
import img3 from '../../assets/card-img/img-3.png';
import user1 from '../../assets/user/1.png';
import user2 from '../../assets/user/2.png';
import user3 from '../../assets/user/3.png';

const CardUi = () => {
  const innerTile =
    'rounded-xl bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 backdrop-blur-md';

  return (
    <div className="px-4 sm:px-5 lg:px-6 pt-4 sm:pt-5 pb-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1
            className={cx(
              FONT_DISPLAY,
              'text-2xl sm:text-3xl font-medium tracking-tight leading-tight',
              ORGANIC_SURFACES.textPrimary
            )}
          >
            Card components
          </h1>
          <p className={cx('text-sm mt-1', ORGANIC_SURFACES.textMuted)}>
            Unified translucent frosted glass containers with layered inner tiles and clinical layouts
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'Card' },
          ]}
        />
      </div>

      {/* 01: Metric & Stat Cards */}
      <section className="space-y-3.5">
        <div>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            01 · KPI Summary
          </p>
          <h2 className={cx('text-base font-medium mt-0.5', ORGANIC_SURFACES.textPrimary)}>
            Metric &amp; Stat Cards
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <Card hover>
            <div className="flex items-center gap-3.5">
              <div className="h-11 w-11 rounded-xl bg-primary/15 border border-primary/25 text-primary-700 dark:text-primary-300 flex items-center justify-center shrink-0">
                <Users size={20} strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <div className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>Active Patients</div>
                <div className={cx('text-xs', ORGANIC_SURFACES.textMuted)}>+184 admissions</div>
              </div>
              <div className={cx(FONT_MONO, 'text-2xl font-semibold tabular-nums ms-auto', ORGANIC_SURFACES.textPrimary)}>
                1,284
              </div>
            </div>
          </Card>

          <Card hover>
            <div className="flex items-center gap-3.5">
              <div className="h-11 w-11 rounded-xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                <Bed size={20} strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <div className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>Ready Beds</div>
                <div className={cx('text-xs', ORGANIC_SURFACES.textMuted)}>Across 6 wards</div>
              </div>
              <div className={cx(FONT_MONO, 'text-2xl font-semibold tabular-nums ms-auto', ORGANIC_SURFACES.textPrimary)}>
                166
              </div>
            </div>
          </Card>

          <Card hover>
            <div className="flex items-center gap-3.5">
              <div className="h-11 w-11 rounded-xl bg-amber-500/15 border border-amber-500/25 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                <Star size={20} strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <div className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>Care Score</div>
                <div className={cx('text-xs', ORGANIC_SURFACES.textMuted)}>HCAHPS 30d</div>
              </div>
              <div className={cx(FONT_MONO, 'text-2xl font-semibold tabular-nums ms-auto', ORGANIC_SURFACES.textPrimary)}>
                4.9
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* 02: Featured Horizontal Media Card */}
      <section className="space-y-3.5">
        <div>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            02 · Split Media
          </p>
          <h2 className={cx('text-base font-medium mt-0.5', ORGANIC_SURFACES.textPrimary)}>
            Horizontal Media Card
          </h2>
        </div>
        <Card padding={false} className="overflow-hidden" innerClassName="flex flex-col md:flex-row">
          <div className="w-full md:w-1/3 h-52 md:h-auto md:min-h-full shrink-0 relative overflow-hidden">
            <img src={img1} alt="Hospital shift handoff" className="w-full h-full object-cover" />
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <h3 className={cx('text-lg font-medium', ORGANIC_SURFACES.textPrimary)}>
                  Clinical Shift Handoff
                </h3>
                <Badges variant="soft" color="primary" rounded="pill" size="sm">
                  Day Shift · 07:00
                </Badges>
              </div>
              <p className={cx('mt-1 text-sm', ORGANIC_SURFACES.textMuted)}>
                On-duty specialists and nursing leads assigned to active inpatient wards.
              </p>
              <ul className="divide-y divide-stone-200/70 dark:divide-white/10 my-4">
                {['Dr. Sarah Mitchell', 'Dr. Arthur Pendelton', 'Nurse Elena Rostova', 'Dr. Priya Patel'].map((name) => (
                  <li key={name} className="py-2.5 flex items-center gap-3">
                    <span className="h-8 w-8 rounded-full bg-primary/15 border border-primary/25 text-primary-700 dark:text-primary-300 flex items-center justify-center text-xs font-semibold shrink-0">
                      {name.replace(/^(Dr\.|Nurse)\s+/, '')[0]}
                    </span>
                    <span className={cx('flex-1 text-sm font-medium', ORGANIC_SURFACES.textSecondary)}>{name}</span>
                    <Button color="primary" size="xs" variant="soft" rounded="full">
                      View
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Button color="primary" rounded="full" rightIcon={<ArrowRight size={15} strokeWidth={1.5} />}>
                View full roster
              </Button>
            </div>
          </div>
        </Card>
      </section>

      {/* 03: Basic Image Content Cards */}
      <section className="space-y-3.5">
        <div>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            03 · Media Layout
          </p>
          <h2 className={cx('text-base font-medium mt-0.5', ORGANIC_SURFACES.textPrimary)}>
            Image Content Cards
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <Card hover padding={false} className="overflow-hidden">
            <div className="aspect-5/3">
              <img src={img1} alt="Cardiology ward" className="object-cover w-full h-full" />
            </div>
            <div className="p-5">
              <h3 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>Cardiology Ward Overview</h3>
              <p className={cx('text-sm my-2.5', ORGANIC_SURFACES.textMuted)}>
                Real-time inpatient census, continuous ECG telemetry monitoring, and bedside nursing coverage.
              </p>
              <Button color="primary" size="sm" rounded="full">
                Open Ward
              </Button>
            </div>
          </Card>

          <Card hover padding={false} className="overflow-hidden">
            <div className="p-5">
              <h3 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>Diagnostic Imaging Suite</h3>
              <p className={cx('text-sm my-2.5', ORGANIC_SURFACES.textMuted)}>
                High-resolution 3T MRI, dual-source CT scheduling, and automated PACS radiology reporting.
              </p>
              <Button color="primary" size="sm" rounded="full">
                View Lab Queue
              </Button>
            </div>
            <div className="aspect-5/3">
              <img src={img2} alt="Diagnostic imaging" className="object-cover w-full h-full" />
            </div>
          </Card>

          <Card hover padding={false} className="overflow-hidden">
            <div className="p-5 pb-3 flex items-center justify-between gap-2">
              <h3 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>Emergency Trauma Bays</h3>
              <Badges variant="soft" color="danger" rounded="pill" size="sm">
                Level-1
              </Badges>
            </div>
            <div className="aspect-5/3">
              <img src={img3} alt="Emergency trauma" className="object-cover w-full h-full" />
            </div>
            <div className="p-5">
              <p className={cx('text-sm mb-3', ORGANIC_SURFACES.textMuted)}>
                Rapid resuscitation suites with live EMS ambulance telemetry and STAT triage queues.
              </p>
              <Button color="primary" size="sm" rounded="full">
                View Triage
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* 04: Profile Cards */}
      <section className="space-y-3.5">
        <div>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            04 · Directory
          </p>
          <h2 className={cx('text-base font-medium mt-0.5', ORGANIC_SURFACES.textPrimary)}>
            Clinician Profile Cards
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            [user1, 'Dr. Sarah Mitchell', 'Chief Medical Officer', 'Cardiology'],
            [user2, 'Dr. Arthur Pendelton', 'Lead Trauma Surgeon', 'Emergency'],
            [user3, 'Dr. Elena Rostova', 'Head of Critical Care', 'ICU Wing'],
          ].map(([avatar, name, role, dept]) => (
            <Card hover key={name} className="text-center">
              <img
                src={avatar}
                alt={name}
                className="h-20 w-20 rounded-full mx-auto object-cover ring-2 ring-primary/30"
              />
              <div className={cx('mt-3 text-base font-medium', ORGANIC_SURFACES.textPrimary)}>{name}</div>
              <div className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>{role} · {dept}</div>
              <div className="mt-4 flex items-center justify-center gap-2">
                <Button size="sm" variant="solid" color="primary" rounded="full" leftIcon={<Mail size={14} strokeWidth={1.5} />}>
                  Message
                </Button>
                <Button size="sm" variant="glass" color="secondary" rounded="full" leftIcon={<Phone size={14} strokeWidth={1.5} />}>
                  Page
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 05: List & Activity Cards */}
      <section className="space-y-3.5">
        <div>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            05 · Queues &amp; Rosters
          </p>
          <h2 className={cx('text-base font-medium mt-0.5', ORGANIC_SURFACES.textPrimary)}>
            List &amp; Activity Cards
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Card>
            <div className="flex items-center justify-between pb-3 border-b border-stone-200/70 dark:border-white/10">
              <div className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>On-Call Specialists</div>
              <Badges variant="solid" color="primary" rounded="pill" size="sm">
                4 Active
              </Badges>
            </div>
            <div className="space-y-2.5 mt-4">
              {['Dr. Sarah Mitchell', 'Dr. Arthur Pendelton', 'Dr. Priya Patel', 'Dr. Carlos Mendez'].map((name) => (
                <div key={name} className={cx('p-3 flex items-center gap-3', innerTile)}>
                  <span className="h-8 w-8 rounded-full bg-primary/15 border border-primary/25 text-primary-700 dark:text-primary-300 flex items-center justify-center text-xs font-semibold shrink-0">
                    {name.replace('Dr. ', '')[0]}
                  </span>
                  <div className={cx('flex-1 text-sm font-medium', ORGANIC_SURFACES.textPrimary)}>{name}</div>
                  <Button size="xs" variant="glass" color="secondary" rounded="full">
                    Profile
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between pb-3 border-b border-stone-200/70 dark:border-white/10">
              <div className={cx('font-medium', ORGANIC_SURFACES.textPrimary)}>Clinical Tasks</div>
              <Badges variant="soft" color="success" rounded="pill" size="sm">
                3 Pending
              </Badges>
            </div>
            <div className="space-y-2.5 mt-4">
              {[
                { title: 'ICU morning rounds at 08:00', date: 'Today', dot: 'bg-emerald-500' },
                { title: 'Review Troponin STAT panels', date: 'In 30 mins', dot: 'bg-rose-500' },
                { title: 'Surgical theater readiness check', date: 'Shift B', dot: 'bg-amber-500' },
              ].map((task) => (
                <div key={task.title} className={cx('p-3 flex items-center gap-3', innerTile)}>
                  <span className={cx('h-2.5 w-2.5 rounded-full shrink-0', task.dot)} />
                  <div className="flex-1 min-w-0">
                    <div className={cx('text-sm font-medium truncate', ORGANIC_SURFACES.textPrimary)}>{task.title}</div>
                    <div className={cx(FONT_MONO, 'text-xs', ORGANIC_SURFACES.textMuted)}>{task.date}</div>
                  </div>
                  <Button size="xs" variant="soft" color="primary" rounded="full">
                    Open
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* 06: Plan / SLA Tier Cards */}
      <section className="space-y-3.5">
        <div>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            06 · Service Tiers
          </p>
          <h2 className={cx('text-base font-medium mt-0.5', ORGANIC_SURFACES.textPrimary)}>
            Clinical Telemetry Tiers
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              tier: 'Outpatient Clinic',
              price: '45 Beds',
              desc: 'Standard ambulatory & consultation suites',
              accent: 'bg-primary',
              features: [
                { label: 'FHIR R4 EHR sync', ok: true },
                { label: 'Vitals queue scheduling', ok: true },
                { label: '24/7 ICU waveform telemetry', ok: false },
              ],
            },
            {
              tier: 'Acute Care Campus',
              price: '240 Beds',
              desc: 'Multi-ward telemetry & automated STAT labs',
              accent: 'bg-emerald-500',
              featured: true,
              features: [
                { label: 'FHIR R4 EHR sync', ok: true },
                { label: 'Vitals queue scheduling', ok: true },
                { label: '24/7 ICU waveform telemetry', ok: true },
              ],
            },
            {
              tier: 'Trauma Network',
              price: '1,450 Beds',
              desc: 'Regional multi-hospital command grid',
              accent: 'bg-amber-500',
              features: [
                { label: 'FHIR R4 EHR sync', ok: true },
                { label: 'EMS live dispatch relay', ok: true },
                { label: 'Dedicated biometric vault', ok: true },
              ],
            },
          ].map((plan) => (
            <Card hover key={plan.tier} className="relative overflow-hidden pt-7">
              <div className={cx('absolute top-0 inset-x-0 h-1.5', plan.accent)} />
              <div className="flex items-center justify-between gap-2">
                <div className={cx('text-sm font-medium', ORGANIC_SURFACES.textMuted)}>{plan.tier}</div>
                {plan.featured && (
                  <Badges variant="soft" color="primary" rounded="pill" size="sm">
                    Active Campus
                  </Badges>
                )}
              </div>
              <div className={cx(FONT_DISPLAY, 'text-3xl font-semibold mt-1', ORGANIC_SURFACES.textPrimary)}>
                {plan.price}
              </div>
              <p className={cx('text-xs mt-1', ORGANIC_SURFACES.textMuted)}>{plan.desc}</p>
              <div className="mt-4 space-y-2.5">
                {plan.features.map((feat) => (
                  <div key={feat.label} className={cx('flex items-center gap-2 text-sm', ORGANIC_SURFACES.textSecondary)}>
                    {feat.ok ? (
                      <Check size={15} strokeWidth={1.75} className="text-emerald-500 shrink-0" />
                    ) : (
                      <X size={15} strokeWidth={1.75} className="text-rose-500 shrink-0" />
                    )}
                    <span>{feat.label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5">
                <Button
                  block
                  rounded="full"
                  color={plan.featured ? 'primary' : 'secondary'}
                  variant={plan.featured ? 'solid' : 'glass'}
                >
                  Inspect Allocation
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 07: Call To Action & Icon Header Cards */}
      <section className="space-y-3.5">
        <div>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            07 · Actions &amp; Highlights
          </p>
          <h2 className={cx('text-base font-medium mt-0.5', ORGANIC_SURFACES.textPrimary)}>
            Call To Action &amp; Icon Header Cards
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Card>
            <h3 className={cx('text-lg font-medium', ORGANIC_SURFACES.textPrimary)}>Admit Transfer Patient</h3>
            <p className={cx('text-sm mt-1', ORGANIC_SURFACES.textMuted)}>
              Assign an inpatient bed, route STAT blood panels, and notify the receiving ward team.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <Button color="primary" rounded="full" rightIcon={<ArrowRight size={15} strokeWidth={1.5} />}>
                Start Intake
              </Button>
              <Button variant="glass" color="secondary" rounded="full">
                Check Capacity
              </Button>
            </div>
          </Card>

          <Card>
            <h3 className={cx('text-lg font-medium', ORGANIC_SURFACES.textPrimary)}>Emergency Code Broadcast</h3>
            <p className={cx('text-sm mt-1', ORGANIC_SURFACES.textMuted)}>
              Dispatch rapid response trauma paging across surgical theaters and ICU bays.
            </p>
            <div className="mt-4">
              <Button color="danger" variant="solid" rounded="full" rightIcon={<ArrowRight size={15} strokeWidth={1.5} />}>
                Open Trauma Dispatch
              </Button>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              tone: 'bg-primary/15 border-primary/25 text-primary-700 dark:text-primary-300',
              title: 'Telemetry',
              desc: '142 active ECG streams',
              icon: Activity,
            },
            {
              tone: 'bg-emerald-500/15 border-emerald-500/25 text-emerald-700 dark:text-emerald-300',
              title: 'Verified EHR',
              desc: 'HIPAA vault encrypted',
              icon: ShieldCheck,
            },
            {
              tone: 'bg-amber-500/15 border-amber-500/25 text-amber-700 dark:text-amber-300',
              title: 'Lab Queue',
              desc: '6 panels awaiting sign-off',
              icon: Clock,
            },
            {
              tone: 'bg-rose-500/15 border-rose-500/25 text-rose-700 dark:text-rose-300',
              title: 'Critical Triage',
              desc: '3 Level-1 bays active',
              icon: AlertTriangle,
            },
          ].map(({ tone, title, desc, icon: Icon }) => (
            <Card hover key={title}>
              <div className={cx('h-11 w-11 rounded-xl border flex items-center justify-center', tone)}>
                <Icon size={20} strokeWidth={1.5} />
              </div>
              <div className={cx('mt-4 text-base font-medium', ORGANIC_SURFACES.textPrimary)}>{title}</div>
              <div className={cx('text-xs mt-1', ORGANIC_SURFACES.textMuted)}>{desc}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* 08: Clinical Notes & Overlay Cards */}
      <section className="space-y-3.5">
        <div>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            08 · Notes &amp; Media Overlays
          </p>
          <h2 className={cx('text-base font-medium mt-0.5', ORGANIC_SURFACES.textPrimary)}>
            Clinical Briefings &amp; Overlay Cards
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              cls: '',
              quote: 'Continuous bedside telemetry reduced ICU escalation latency by 34% across surgical wings.',
              author: 'Dr. Sarah Mitchell · Chief Medical Officer',
            },
            {
              cls: 'bg-emerald-500/10 border-emerald-500/25',
              quote: 'Zero medication reconciliation discrepancies logged over the past 14 inpatient shift cycles.',
              author: 'Dr. Priya Patel · Clinical Pharmacy',
            },
            {
              cls: 'bg-rose-500/10 border-rose-500/25',
              quote: 'Level-1 trauma transfer protocol stabilized Bay 02 within 6 minutes of EMS arrival.',
              author: 'Dr. Arthur Pendelton · Trauma Lead',
            },
          ].map((note, idx) => (
            <Card key={idx} className={note.cls}>
              <Quote size={20} strokeWidth={1.5} className="text-primary mb-3" />
              <p className={cx('text-sm leading-relaxed', ORGANIC_SURFACES.textSecondary)}>&ldquo;{note.quote}&rdquo;</p>
              <div className={cx('mt-3 text-xs flex items-center gap-1.5', ORGANIC_SURFACES.textMuted)}>
                <Stethoscope size={13} strokeWidth={1.5} />
                <span>{note.author}</span>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { img: img1, title: 'Cardiology Wing Floorplan', tag: '4 min brief' },
            { img: img2, title: 'Automated Pathology Track', tag: 'Lab protocol' },
            { img: img3, title: 'EMS Rapid Resuscitation', tag: 'Trauma guide' },
          ].map((item) => (
            <Card key={item.title} hover padding={false} className="relative overflow-hidden">
              <img src={item.img} alt={item.title} className="w-full h-44 object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-stone-950/85 via-stone-950/20 to-transparent" />
              <div className="absolute bottom-3.5 inset-x-4 text-white">
                <div className="text-xs text-white/80 flex items-center gap-1.5 mb-1">
                  <Clock size={12} strokeWidth={1.5} />
                  <span>{item.tag}</span>
                </div>
                <div className="text-base font-medium">{item.title}</div>
              </div>
            </Card>
          ))}

          {[
            { badge: 'Active', color: 'success', title: 'Bedside Telemetry', desc: 'Synced with HL7 v2.5 vitals stream.' },
            { badge: 'STAT', color: 'danger', title: 'Critical Lab Callback', desc: 'Immediate physician acknowledgment required.' },
            { badge: 'Scheduled', color: 'primary', title: 'OR Suite Maintenance', desc: 'Sterilization window at 22:00 shift change.' },
          ].map((item) => (
            <Card hover key={item.title} className="relative">
              <div className="flex items-start justify-between gap-3">
                <div className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>{item.title}</div>
                <Badges variant="soft" color={item.color} rounded="pill" size="sm">
                  {item.badge}
                </Badges>
              </div>
              <p className={cx('text-sm mt-1.5', ORGANIC_SURFACES.textMuted)}>{item.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* 09: Accent Header & Gradient Cards */}
      <section className="space-y-3.5">
        <div>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            09 · Visual Accents
          </p>
          <h2 className={cx('text-base font-medium mt-0.5', ORGANIC_SURFACES.textPrimary)}>
            Header Strip &amp; Accent Surface Cards
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { bg: 'bg-primary', title: 'Primary Ward Header', body: 'Top accent strips group related clinical modules clearly.' },
            { bg: 'bg-emerald-600', title: 'Nominal Status Header', body: 'Indicates cleared pathways and balanced bed utilization.' },
            { bg: 'bg-rose-600', title: 'Critical Escalation Header', body: 'Highlights STAT alerts or Code Blue dispatch panels.' },
          ].map((hdr) => (
            <Card key={hdr.title} padding={false} className="overflow-hidden">
              <div className={cx('h-10 flex items-center px-5 text-white font-medium text-sm', hdr.bg)}>
                {hdr.title}
              </div>
              <div className="p-5">
                <div className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>Section Container</div>
                <p className={cx('text-xs mt-1.5', ORGANIC_SURFACES.textMuted)}>{hdr.body}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { grad: 'from-primary-500 via-primary-600 to-primary-800', label: 'Primary', title: 'Command Focus' },
            { grad: 'from-emerald-500 via-emerald-600 to-teal-700', label: 'Nominal', title: 'Telemetry Synced' },
            { grad: 'from-rose-500 via-rose-600 to-pink-700', label: 'Critical', title: 'Trauma Priority' },
            { grad: 'from-amber-400 via-amber-500 to-orange-600', label: 'Caution', title: 'Bed Turnover' },
          ].map((card) => (
            <Card key={card.title} className={cx('bg-linear-to-br border-white/30 text-white', card.grad)}>
              <div className={cx(FONT_MONO, 'text-xs uppercase tracking-wider text-white/80')}>{card.label}</div>
              <div className="text-base font-medium mt-1 text-white">{card.title}</div>
              <p className="mt-2 text-xs text-white/85">
                High-contrast surface card for urgent clinical callouts.
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CardUi;
