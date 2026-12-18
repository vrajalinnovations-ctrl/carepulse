import { useState } from 'react';
import {
  Mail,
  User,
  Phone,
  Calendar,
  Lock,
  Home,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import Card from '../../components/ui/card';
import Input from '../../components/ui/input';
import Breadcrumb from '../../components/ui/breadcrumbs';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const InputUi = () => {
  const [search, setSearch] = useState('');
  const [bio, setBio] = useState('');
  const [age, setAge] = useState('28');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [pwd, setPwd] = useState('');
  const [vol, setVol] = useState(65);
  const [color, setColor] = useState('#0369a1');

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
            Input controls
          </h1>
          <p className={cx('text-sm mt-1', ORGANIC_SURFACES.textMuted)}>
            Frosted glass form fields, clinical steppers, attachments, and focus-glowing validations
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'Input' },
          ]}
        />
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {/* 01: Standard Form Fields */}
        <Card className="md:col-span-2">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
                Essential form inputs
              </h2>
              <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                Frosted text fields with leading icons, addons, and helper captions
              </p>
            </div>
            <span
              className={cx(
                FONT_MONO,
                'text-xs font-medium px-2.5 py-1 rounded-full bg-primary/15 text-primary-700 dark:text-primary-300 border border-primary/25 shrink-0'
              )}
            >
              PulseCare EHR
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <Input
              label="Full name"
              id="input-name"
              name="name"
              placeholder="Dr. Sarah Jenkins"
              leadingIcon={<User size={16} strokeWidth={1.5} />}
              required
            />
            <Input
              label="Email address"
              id="input-email"
              name="input-email"
              type="email"
              placeholder="s.jenkins@hospital.org"
              leadingIcon={<Mail size={16} strokeWidth={1.5} />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              helper="Hospital intranet delivery only."
            />
            <Input
              label="Contact phone"
              id="input-phone"
              name="input-phone"
              type="tel"
              placeholder="(555) 234-5678"
              addonStart="+1"
              leadingIcon={<Phone size={16} strokeWidth={1.5} />}
            />
            <Input
              label="Appointment date"
              id="input-date"
              name="input-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              leadingIcon={<Calendar size={16} strokeWidth={1.5} />}
            />
          </div>
        </Card>

        {/* 02: Credentials & Search */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Credentials, search & steppers
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Password reveal toggle, clearable search, numeric stepper, and file dropzone
          </p>
          <div className="space-y-4">
            <Input
              label="Account password"
              id="input-pwd"
              name="input-pwd"
              autoComplete="new-password"
              type="password"
              placeholder="Enter password"
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              leadingIcon={<Lock size={16} strokeWidth={1.5} />}
              helper="Minimum 8 characters with numbers."
            />
            <Input
              label="Live patient search"
              id="input-search"
              name="input-search"
              type="search"
              placeholder="Search by patient ID or name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              clearable
            />
            <Input
              label="Patient age"
              id="input-age"
              name="input-age"
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              min={0}
              max={120}
              step={1}
            />
            <Input
              label="Medical record attachment (PDF)"
              id="input-resume"
              name="input-resume"
              type="file"
              placeholder="Attach pathology report or imaging..."
            />
          </div>
        </Card>

        {/* 03: Surface Styles & Variants */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Input surface variants
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Frosted outline, glass, soft tonal fill, underline, and borderless ghost
          </p>
          <div className="space-y-4">
            <Input
              label="Frosted outline (Default)"
              id="input-def-var"
              placeholder="Frosted glass field"
              variant="outline"
            />
            <Input
              label="Glass input"
              id="input-glass-var"
              placeholder="Deep translucent field"
              variant="glass"
            />
            <Input
              label="Soft tinted fill"
              id="input-soft-var"
              placeholder="Primary tinted frosted fill"
              variant="soft"
            />
            <Input
              label="Underline minimal"
              id="input-underline-var"
              placeholder="Bottom border minimal"
              variant="underline"
            />
            <Input
              label="Ghost borderless"
              id="input-ghost-var"
              placeholder="Transparent borderless field"
              variant="ghost"
            />
          </div>
        </Card>

        {/* 04: Validation States & Feedback */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Validation & feedback states
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Glowing validation borders for error states, verified inputs, and locked records
          </p>
          <div className="space-y-4">
            <Input
              label="Validation error state"
              id="input-error"
              name="input-error"
              defaultValue="invalid_ehr_number"
              error="Electronic Health Record ID not recognized in database."
              leadingIcon={<AlertCircle size={16} strokeWidth={1.5} />}
            />
            <Input
              label="Verification success state"
              id="input-success"
              name="input-success"
              defaultValue="verified.specialist@pulsecare.org"
              success
              helper="Physician license credentials verified active."
              leadingIcon={<CheckCircle2 size={16} strokeWidth={1.5} />}
            />
            <Input
              label="Disabled patient record"
              id="input-disabled"
              defaultValue="Locked: Ward 3 Isolation Room"
              disabled
              helper="Record is locked during active surgery."
            />
          </div>
        </Card>

        {/* 05: Sizing Scale */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Component sizing scale
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Consistent height densities for compact EHR tables or spacious intake forms
          </p>
          <div className="space-y-4">
            <Input
              label="Compact size (sm)"
              id="input-sm"
              size="sm"
              placeholder="Compact EHR input"
              leadingIcon={<User size={15} strokeWidth={1.5} />}
            />
            <Input
              label="Standard size (md)"
              id="input-md"
              size="md"
              placeholder="Standard clinical field"
              leadingIcon={<User size={16} strokeWidth={1.5} />}
            />
            <Input
              label="Spacious size (lg)"
              id="input-lg"
              size="lg"
              placeholder="Large touch-friendly input"
              leadingIcon={<User size={16} strokeWidth={1.5} />}
            />
          </div>
        </Card>

        {/* 06: Dropdown Select & Textarea */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Select menu & notes textarea
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Ward selectors and multi-line clinical notes with live character count
          </p>
          <div className="space-y-4">
            <Input
              type="select"
              label="Clinical ward assignment"
              id="input-ward"
              placeholder="Select assigned ward..."
              options={[
                { label: 'Intensive Care Unit (ICU)', value: 'icu' },
                { label: 'Cardiology Telemetry Wing', value: 'cardiology' },
                { label: 'Pediatric Care Center', value: 'pediatrics' },
                { label: 'Trauma Resuscitation Bays', value: 'trauma' },
              ]}
            />
            <Input
              label="Clinical consultation notes"
              id="input-bio"
              name="input-bio"
              type="textarea"
              placeholder="Document patient observations, dosage adjustments, and symptoms..."
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              showCount
              maxLength={200}
            />
          </div>
        </Card>

        {/* 07: Prefix & Suffix Addons */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Prefix / suffix addons & controls
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Currency units, facility URLs, color swatch, and telemetry slider
          </p>
          <div className="space-y-4">
            <Input
              label="Procedure co-pay amount"
              id="amount"
              name="amount"
              type="number"
              placeholder="75.00"
              addonStart="$"
              addonEnd="USD"
              step={5}
            />
            <Input
              label="Hospital department URL"
              id="url-addon"
              placeholder="pulsecare.org/dept"
              addonStart="https://"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label className={cx('block mb-1.5 text-xs font-medium', ORGANIC_SURFACES.textSecondary)}>
                  Unit theme accent
                </label>
                <Input
                  id="favColor"
                  name="favColor"
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="vol" className={cx('text-xs font-medium', ORGANIC_SURFACES.textSecondary)}>
                    Telemetry alarm volume
                  </label>
                  <span className={cx(FONT_MONO, 'text-xs font-medium tabular-nums text-primary-700 dark:text-primary-300')}>
                    {vol}%
                  </span>
                </div>
                <Input
                  id="vol"
                  name="vol"
                  type="range"
                  value={vol}
                  onChange={(e) => setVol(e.target.value)}
                  min={0}
                  max={100}
                />
              </div>
            </div>
          </div>
        </Card>
      </form>
    </div>
  );
};

export default InputUi;
