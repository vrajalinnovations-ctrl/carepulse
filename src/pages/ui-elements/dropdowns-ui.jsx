import { useState } from 'react';
import {
  Pencil,
  Trash2,
  Share2,
  Download,
  Link2,
  Copy,
  Home,
  SlidersHorizontal,
  Filter,
} from 'lucide-react';
import DropDown from '../../components/ui/dropdowns';
import Card from '../../components/ui/card';
import Breadcrumb from '../../components/ui/breadcrumbs';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const sampleItems = [
  { id: 'edit', label: 'Edit record', icon: <Pencil size={15} strokeWidth={1.5} />, kbd: '⌘E' },
  { id: 'share', label: 'Share chart', icon: <Share2 size={15} strokeWidth={1.5} /> },
  { id: 'copyLink', label: 'Copy link', icon: <Link2 size={15} strokeWidth={1.5} /> },
  { id: 'duplicate', label: 'Duplicate', icon: <Copy size={15} strokeWidth={1.5} /> },
  { id: 'download', label: 'Export PDF', icon: <Download size={15} strokeWidth={1.5} /> },
  { id: 'div-1', divider: true },
  { id: 'delete', label: 'Archive entry', icon: <Trash2 size={15} strokeWidth={1.5} />, danger: true },
];

const unitOptions = [
  { value: 'icu', label: 'ICU Telemetry Unit' },
  { value: 'cardiology', label: 'Cardiology Ward 3A' },
  { value: 'triage', label: 'Emergency Triage Bay' },
  { value: 'pathology', label: 'Pathology Diagnostics' },
];

const DropDownUi = () => {
  const [selectedUnit, setSelectedUnit] = useState(unitOptions[0]);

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
            Dropdown menus
          </h1>
          <p className={cx('text-sm mt-1', ORGANIC_SURFACES.textMuted)}>
            Frosted glass contextual overlays with viewport-aware placement and glowing triggers
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'Dropdowns' },
          ]}
        />
      </div>

      {/* Main Showcase Variants */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
                Trigger surface variants
              </h2>
              <p className={cx('text-xs mt-0.5', ORGANIC_SURFACES.textMuted)}>
                Frosted glass, soft, solid, outline, and ghost triggers paired with translucent glass menus
              </p>
            </div>
            <span
              className={cx(
                FONT_MONO,
                'text-xs font-medium px-2.5 py-1 rounded-full bg-primary/15 text-primary-700 dark:text-primary-300 border border-primary/25 shrink-0'
              )}
            >
              Glass overlay
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <DropDown label="Glass / Primary" color="primary" variant="glass" items={sampleItems} />
            <DropDown label="Soft / Primary" color="primary" variant="soft" items={sampleItems} />
            <DropDown label="Solid / Primary" color="primary" variant="solid" items={sampleItems} />
            <DropDown label="Outline / Success" color="success" variant="outline" items={sampleItems} />
            <DropDown label="Ghost / Indigo" color="indigo" variant="ghost" items={sampleItems} />
          </div>
        </Card>

        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Controlled selection
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Single-select state with active check indicator
          </p>
          <DropDown
            block
            justify
            color="primary"
            variant="glass"
            leftIcon={<Filter size={15} strokeWidth={1.5} />}
            selectedItem={selectedUnit}
            onSelect={setSelectedUnit}
            items={unitOptions}
          />
        </Card>
      </div>

      {/* Configuration & Behavior Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {/* Sizes and Rounding */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Sizes & corner styles
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Compact, standard, and glowing full-pill menus
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <DropDown label="Small" size="sm" rounded="lg" color="primary" variant="solid" items={sampleItems} />
            <DropDown label="Medium" size="md" rounded="lg" color="success" variant="soft" items={sampleItems} />
            <DropDown label="Large pill" size="lg" rounded="full" color="danger" variant="outline" items={sampleItems} />
          </div>
        </Card>

        {/* Placements */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Placements
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Auto-flips cleanly when near viewport boundaries
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <DropDown label="Bottom start" placement="bottom-start" color="primary" variant="soft" items={sampleItems} />
            <DropDown label="Bottom end" placement="bottom-end" color="secondary" variant="solid" items={sampleItems} />
            <DropDown label="Top start" placement="top-start" color="success" variant="outline" items={sampleItems} />
            <DropDown label="Top end" placement="top-end" color="danger" variant="ghost" items={sampleItems} />
          </div>
        </Card>

        {/* Transitions */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Transitions
          </h2>
          <p className={cx('text-xs mt-0.5 mb-4', ORGANIC_SURFACES.textMuted)}>
            Smooth organic scale, fade, and slide reveals
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <DropDown label="Scale" transition="scale" color="primary" variant="soft" items={sampleItems} />
            <DropDown label="Fade" transition="fade" color="success" variant="solid" items={sampleItems} />
            <DropDown label="Slide" transition="slide" color="danger" variant="outline" items={sampleItems} />
          </div>
        </Card>
      </div>

      {/* Color Variants Container */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5">
        {/* Glass */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Frosted glass triggers
          </h2>
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <DropDown label="Primary" color="primary" variant="glass" items={sampleItems} />
            <DropDown label="Secondary" color="secondary" variant="glass" items={sampleItems} />
            <DropDown label="Success" color="success" variant="glass" items={sampleItems} />
            <DropDown label="Danger" color="danger" variant="glass" items={sampleItems} />
            <DropDown label="Warning" color="warning" variant="glass" items={sampleItems} />
            <DropDown label="Info" color="info" variant="glass" items={sampleItems} />
            <DropDown label="Purple" color="purple" variant="glass" items={sampleItems} />
            <DropDown label="Pink" color="pink" variant="glass" items={sampleItems} />
            <DropDown label="Teal" color="teal" variant="glass" items={sampleItems} />
            <DropDown label="Indigo" color="indigo" variant="glass" items={sampleItems} />
          </div>
        </Card>

        {/* Soft */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Soft tinted triggers
          </h2>
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <DropDown label="Primary" color="primary" variant="soft" items={sampleItems} />
            <DropDown label="Secondary" color="secondary" variant="soft" items={sampleItems} />
            <DropDown label="Success" color="success" variant="soft" items={sampleItems} />
            <DropDown label="Danger" color="danger" variant="soft" items={sampleItems} />
            <DropDown label="Warning" color="warning" variant="soft" items={sampleItems} />
            <DropDown label="Info" color="info" variant="soft" items={sampleItems} />
            <DropDown label="Purple" color="purple" variant="soft" items={sampleItems} />
            <DropDown label="Pink" color="pink" variant="soft" items={sampleItems} />
            <DropDown label="Teal" color="teal" variant="soft" items={sampleItems} />
            <DropDown label="Indigo" color="indigo" variant="soft" items={sampleItems} />
          </div>
        </Card>

        {/* Solid */}
        <Card>
          <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
            Glowing solid triggers
          </h2>
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <DropDown label="Primary" color="primary" variant="solid" items={sampleItems} />
            <DropDown label="Secondary" color="secondary" variant="solid" items={sampleItems} />
            <DropDown label="Success" color="success" variant="solid" items={sampleItems} />
            <DropDown label="Danger" color="danger" variant="solid" items={sampleItems} />
            <DropDown label="Warning" color="warning" variant="solid" items={sampleItems} />
            <DropDown label="Info" color="info" variant="solid" items={sampleItems} />
            <DropDown label="Purple" color="purple" variant="solid" items={sampleItems} />
            <DropDown label="Pink" color="pink" variant="solid" items={sampleItems} />
            <DropDown label="Teal" color="teal" variant="solid" items={sampleItems} />
            <DropDown label="Indigo" color="indigo" variant="solid" items={sampleItems} />
          </div>
        </Card>

        {/* Outline & Icon Ghost */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          <Card>
            <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
              Outline triggers
            </h2>
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <DropDown label="Primary" color="primary" variant="outline" items={sampleItems} />
              <DropDown label="Success" color="success" variant="outline" items={sampleItems} />
              <DropDown label="Danger" color="danger" variant="outline" items={sampleItems} />
              <DropDown label="Warning" color="warning" variant="outline" items={sampleItems} />
              <DropDown label="Info" color="info" variant="outline" items={sampleItems} />
              <DropDown label="Teal" color="teal" variant="outline" items={sampleItems} />
            </div>
          </Card>

          <Card>
            <h2 className={cx('text-base font-medium', ORGANIC_SURFACES.textPrimary)}>
              Compact icon triggers
            </h2>
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <DropDown onlyIcon variant="glass" rounded="full" color="primary" icon={<SlidersHorizontal size={16} strokeWidth={1.5} />} items={sampleItems} />
              <DropDown onlyIcon variant="iconGhost" rounded="full" color="secondary" icon={<Share2 size={16} strokeWidth={1.5} />} items={sampleItems} />
              <DropDown onlyIcon variant="iconGhost" rounded="full" color="success" icon={<Download size={16} strokeWidth={1.5} />} items={sampleItems} />
              <DropDown onlyIcon variant="iconGhost" rounded="full" color="danger" icon={<Trash2 size={16} strokeWidth={1.5} />} items={sampleItems} />
              <DropDown onlyIcon variant="iconGhost" rounded="full" color="warning" icon={<Link2 size={16} strokeWidth={1.5} />} items={sampleItems} />
              <DropDown onlyIcon variant="iconGhost" rounded="full" color="info" icon={<Copy size={16} strokeWidth={1.5} />} items={sampleItems} />
              <DropDown onlyIcon variant="iconGhost" rounded="full" color="purple" icon={<Pencil size={16} strokeWidth={1.5} />} items={sampleItems} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DropDownUi;
