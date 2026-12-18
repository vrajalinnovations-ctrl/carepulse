import {
  Home,
  CheckCircle2,
  AlertTriangle,
  Activity,
  ShieldCheck,
  Clock,
  Sparkles,
  Bell,
  ArrowUpRight,
  HeartPulse,
} from 'lucide-react';
import Badges from '../../components/ui/badges';
import Avatar from '../../components/ui/avatars';
import Button from '../../components/ui/buttons';
import Card from '../../components/ui/card';
import Breadcrumb from '../../components/ui/breadcrumbs';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../../lib/ui-helpers';
import img1 from '../../assets/user/1.png';

const COLORS = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal', 'indigo'];

const BadgesUi = () => {
  return (
    <div className="px-4 sm:px-5 lg:px-6 pt-4 sm:pt-5 pb-6 space-y-5">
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
            Badge components
          </h1>
          <p className={cx('text-sm mt-1', ORGANIC_SURFACES.textMuted)}>
            Frosted status pills, clinical acuity tags, icon badges, and positioned indicator counts
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'Badges' },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Solid Gradient Badges */}
        <Card>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            01 · Solid Gradient
          </p>
          <h3 className={cx('text-base font-medium mt-1', ORGANIC_SURFACES.textPrimary)}>
            Solid Badges
          </h3>
          <div className="flex flex-wrap items-center gap-2.5 mt-4">
            {COLORS.map((c) => (
              <Badges key={`b-${c}`} color={c}>
                {c}
              </Badges>
            ))}
          </div>
        </Card>

        {/* Rounded Pill Solid Badges */}
        <Card>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            02 · Solid Pill
          </p>
          <h3 className={cx('text-base font-medium mt-1', ORGANIC_SURFACES.textPrimary)}>
            Rounded Pill Badges
          </h3>
          <div className="flex flex-wrap items-center gap-2.5 mt-4">
            {COLORS.map((c) => (
              <Badges rounded="pill" key={`p-${c}`} color={c}>
                {c}
              </Badges>
            ))}
          </div>
        </Card>

        {/* Soft Frosted Badges */}
        <Card>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            03 · Soft Translucent
          </p>
          <h3 className={cx('text-base font-medium mt-1', ORGANIC_SURFACES.textPrimary)}>
            Soft Frosted Badges
          </h3>
          <div className="flex flex-wrap items-center gap-2.5 mt-4">
            {COLORS.map((c) => (
              <Badges variant="soft" key={`s-${c}`} color={c}>
                {c}
              </Badges>
            ))}
          </div>
        </Card>

        {/* Soft Pill Badges */}
        <Card>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            04 · Soft Pill
          </p>
          <h3 className={cx('text-base font-medium mt-1', ORGANIC_SURFACES.textPrimary)}>
            Soft Rounded Pill Badges
          </h3>
          <div className="flex flex-wrap items-center gap-2.5 mt-4">
            {COLORS.map((c) => (
              <Badges variant="soft" rounded="pill" key={`sp-${c}`} color={c}>
                {c}
              </Badges>
            ))}
          </div>
        </Card>

        {/* Outline Frosted Badges */}
        <Card>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            05 · Frosted Outline
          </p>
          <h3 className={cx('text-base font-medium mt-1', ORGANIC_SURFACES.textPrimary)}>
            Outline Badges
          </h3>
          <div className="flex flex-wrap items-center gap-2.5 mt-4">
            {COLORS.map((c) => (
              <Badges variant="outline" key={`o-${c}`} color={c}>
                {c}
              </Badges>
            ))}
          </div>
        </Card>

        {/* Frosted Glass Badges */}
        <Card>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            06 · Frosted Glass
          </p>
          <h3 className={cx('text-base font-medium mt-1', ORGANIC_SURFACES.textPrimary)}>
            Glass Surface Badges
          </h3>
          <div className="flex flex-wrap items-center gap-2.5 mt-4">
            {COLORS.map((c) => (
              <Badges variant="glass" rounded="pill" key={`g-${c}`} color={c}>
                {c}
              </Badges>
            ))}
          </div>
        </Card>

        {/* Sizes & Icon Badges */}
        <Card>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            07 · Scale &amp; Iconography
          </p>
          <h3 className={cx('text-base font-medium mt-1', ORGANIC_SURFACES.textPrimary)}>
            Badge Sizes &amp; Icon Labels
          </h3>
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <Badges size="sm" color="secondary" variant="soft">
              Small
            </Badges>
            <Badges size="md" color="primary" variant="soft">
              Medium
            </Badges>
            <Badges size="lg" color="primary" variant="solid" rounded="pill">
              Large Pill
            </Badges>
            <Badges
              size="md"
              rounded="pill"
              variant="soft"
              color="success"
              leftIcon={<CheckCircle2 />}
            >
              Verified EHR
            </Badges>
            <Badges
              size="md"
              rounded="pill"
              variant="soft"
              color="danger"
              leftIcon={<AlertTriangle />}
            >
              STAT Alert
            </Badges>
            <Badges
              size="md"
              rounded="pill"
              variant="glass"
              color="info"
              leftIcon={<Activity />}
              rightIcon={<ArrowUpRight />}
            >
              Telemetry Live
            </Badges>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-stone-200/70 dark:border-white/10">
            <span className={cx('text-xs', ORGANIC_SURFACES.textMuted)}>Icon-only:</span>
            <Badges onlyIcon size="sm" rounded="pill" variant="soft" color="primary" leftIcon={<Sparkles />} />
            <Badges onlyIcon size="md" rounded="pill" variant="solid" color="success" leftIcon={<ShieldCheck />} />
            <Badges onlyIcon size="lg" rounded="pill" variant="glass" color="danger" leftIcon={<HeartPulse />} />
            <Badges onlyIcon size="md" variant="outline" color="warning" leftIcon={<Clock />} />
          </div>
        </Card>

        {/* Badges With Buttons */}
        <Card>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            08 · Action Counters
          </p>
          <h3 className={cx('text-base font-medium mt-1', ORGANIC_SURFACES.textPrimary)}>
            Badges Inside Buttons
          </h3>
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <Button variant="glass" color="secondary" rounded="full" className="gap-2">
              <Bell size={15} strokeWidth={1.5} />
              <span>Alerts</span>
              <Badges variant="solid" color="danger" size="sm" rounded="pill">
                9
              </Badges>
            </Button>
            <Button variant="soft" color="primary" rounded="full" className="gap-2">
              <span>Lab Queue</span>
              <Badges variant="solid" color="primary" size="sm" rounded="pill">
                4
              </Badges>
            </Button>
            <Button variant="glass" color="secondary" rounded="full" className="gap-2">
              <span>Discharged</span>
              <Badges rounded="pill" variant="soft" color="success" size="sm">
                24
              </Badges>
            </Button>
          </div>
        </Card>

        {/* Positioned Badges */}
        <Card>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            09 · Anchored Overlays
          </p>
          <h3 className={cx('text-base font-medium mt-1', ORGANIC_SURFACES.textPrimary)}>
            Positioned Badges
          </h3>
          <div className="flex flex-wrap items-center gap-8 mt-5">
            <Badges.Positioned
              content={
                <Badges rounded="pill" variant="solid" color="danger" size="sm">
                  9
                </Badges>
              }
            >
              <Button variant="glass" color="secondary" rounded="full">
                Triage Inbox
              </Button>
            </Badges.Positioned>
            <Badges.Positioned
              position="top-left"
              content={
                <Badges rounded="pill" variant="solid" color="warning" size="sm">
                  New
                </Badges>
              }
            >
              <Button variant="glass" color="secondary" rounded="full">
                Wards
              </Button>
            </Badges.Positioned>
            <Badges.Positioned
              position="bottom-right"
              content={
                <Badges rounded="pill" variant="solid" color="primary" size="sm">
                  Live
                </Badges>
              }
            >
              <Button variant="glass" color="secondary" rounded="full">
                ICU Feed
              </Button>
            </Badges.Positioned>
          </div>
        </Card>

        {/* Positioned Indicator Dots */}
        <Card>
          <p className={cx(FONT_MONO, 'text-xs uppercase tracking-wider', ORGANIC_SURFACES.textMuted)}>
            10 · Presence Dots
          </p>
          <h3 className={cx('text-base font-medium mt-1', ORGANIC_SURFACES.textPrimary)}>
            Positioned Indicator Dots
          </h3>
          <div className="flex flex-wrap items-center gap-8 mt-5">
            <Badges.Positioned content={<Badges dot color="success" rounded="pill" />}>
              <Avatar src={img1} />
            </Badges.Positioned>
            <Badges.Positioned
              content={<Badges dot color="danger" rounded="pill" />}
              position="bottom-right"
            >
              <Avatar type="icon" variant="outline" color="teal" />
            </Badges.Positioned>
            <Badges.Positioned
              content={<Badges dot color="warning" rounded="pill" />}
              position="top-left"
            >
              <Avatar type="letter" name="S" variant="solid" color="rose" />
            </Badges.Positioned>
            <Badges.Positioned
              content={<Badges dot size="lg" color="primary" rounded="pill" />}
              position="bottom-right"
            >
              <Avatar type="letter" name="DR" variant="solid" color="primary" />
            </Badges.Positioned>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default BadgesUi;
