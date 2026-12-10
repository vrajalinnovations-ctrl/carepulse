import {
  FiShield,
  FiLock,
  FiAlertTriangle,
  FiActivity,
  FiTerminal,
  FiServer,
  FiCheckCircle,
  FiXCircle,
  FiCpu,
  FiZap,
  FiArrowRight,
  FiDownload,
  FiSettings,
  FiTrash2,
  FiHome,
  FiEye,
  FiRadio,
} from 'react-icons/fi';
import { IoIosClose } from 'react-icons/io';
import { Button, RainbowButton } from '../ui/buttons';
import Card from '../ui/card';
import Breadcrumb from '../ui/breadcrumbs';

const ButtonUi = () => {
  return (
    <div className="p-3.5 sm:p-5 lg:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Button Components</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Interactive hospital operations button variants with clinical intents, diagnostic icons, and loading states
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <FiHome className="w-3.5 h-3.5" /> },
            { label: 'Components' },
            { label: 'UIElements' },
            { label: 'Buttons' },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
        {/* Default Buttons (Solid) */}
        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">Default Buttons (Solid)</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                Primary healthcare action controls with solid fills and ambient status glows
              </p>
            </div>
            <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              CarePulse
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 mt-4">
            <Button intent="primary" leftIcon={<FiShield />}>Triage Check</Button>
            <Button intent="success" leftIcon={<FiCheckCircle />}>Admit Patient</Button>
            <Button intent="danger" leftIcon={<FiXCircle />}>Code Blue</Button>
            <Button intent="warning" leftIcon={<FiAlertTriangle />}>Isolation</Button>
            <Button intent="cyan" leftIcon={<FiActivity />}>Live Vitals</Button>
            <Button intent="purple" leftIcon={<FiCpu />}>Telemetry Sync</Button>
            <Button intent="pink" leftIcon={<FiLock />}>HIPAA Lock</Button>
            <Button intent="teal" leftIcon={<FiServer />}>FHIR Bridge</Button>
            <Button intent="indigo" leftIcon={<FiTerminal />}>Lab Panel</Button>
            <Button intent="neutral" leftIcon={<FiDownload />}>Export Chart</Button>
          </div>
        </Card>

        {/* Clinical Button Sizes */}
        <Card>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Clinical Button Sizes</h3>
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <Button intent="primary" size="xs" leftIcon={<FiShield />}>Mini</Button>
            <Button intent="primary" size="sm" leftIcon={<FiShield />}>Small</Button>
            <Button intent="primary" size="md" leftIcon={<FiShield />}>Medium</Button>
            <Button intent="primary" size="lg" leftIcon={<FiShield />}>Large</Button>
          </div>
        </Card>

        {/* Rounded Pill Buttons */}
        <Card>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Rounded Pill Buttons</h3>
          <div className="flex flex-wrap items-center gap-3.5 mt-4">
            <Button intent="primary" rounded="full">Check In</Button>
            <Button intent="success" rounded="full">Cleared</Button>
            <Button intent="danger" rounded="full">STAT Alert</Button>
            <Button intent="warning" rounded="full">Hold Bed</Button>
            <Button intent="purple" rounded="full">Neuro Care</Button>
            <Button intent="pink" rounded="full">Vault Sign</Button>
            <Button intent="teal" rounded="full">ICU Stream</Button>
            <Button intent="indigo" rounded="full">EHR Sync</Button>
            <Button intent="cyan" rounded="full">Radiology</Button>
            <Button intent="neutral" rounded="full">Shift Log</Button>
          </div>
        </Card>

        {/* Outline Buttons */}
        <Card>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Outline Buttons</h3>
          <div className="flex flex-wrap items-center gap-3.5 mt-4">
            <Button intent="primary" variant="outline">View Chart</Button>
            <Button intent="success" variant="outline">Verify Rx</Button>
            <Button intent="danger" variant="outline">Cancel Order</Button>
            <Button intent="warning" variant="outline">Sanitize Bed</Button>
            <Button intent="purple" variant="outline">Pathology</Button>
            <Button intent="pink" variant="outline">Consent Form</Button>
            <Button intent="teal" variant="outline">Ward Census</Button>
            <Button intent="indigo" variant="outline">HL7 Query</Button>
            <Button intent="cyan" variant="outline">SpO2 History</Button>
          </div>
        </Card>

        {/* Soft Glass Buttons */}
        <Card>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Soft Glass Buttons</h3>
          <div className="flex flex-wrap items-center gap-3.5 mt-4">
            <Button intent="primary" variant="soft">Auto Triage</Button>
            <Button intent="success" variant="soft">Discharged</Button>
            <Button intent="danger" variant="soft">Critical SpO2</Button>
            <Button intent="warning" variant="soft">Low Stock</Button>
            <Button intent="purple" variant="soft">Neuro Panel</Button>
            <Button intent="pink" variant="soft">HIPAA Audit</Button>
            <Button intent="teal" variant="soft">Bed Ready</Button>
            <Button intent="indigo" variant="soft">Lab Queue</Button>
            <Button intent="cyan" variant="soft">ECG Monitor</Button>
          </div>
        </Card>

        {/* Ghost Action Buttons */}
        <Card>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Ghost Action Buttons</h3>
          <div className="flex flex-wrap items-center gap-3.5 mt-4">
            <Button intent="primary" variant="ghost">Overview</Button>
            <Button intent="success" variant="ghost">Stable</Button>
            <Button intent="danger" variant="ghost">Urgent</Button>
            <Button intent="warning" variant="ghost">Pending</Button>
            <Button intent="purple" variant="ghost">Consult</Button>
            <Button intent="pink" variant="ghost">Restricted</Button>
            <Button intent="teal" variant="ghost">On Duty</Button>
            <Button intent="indigo" variant="ghost">Telemetry</Button>
            <Button intent="cyan" variant="ghost">Vitals</Button>
          </div>
        </Card>

        {/* Buttons With Icons */}
        <Card>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Buttons With Icons</h3>
          <div className="flex flex-wrap items-center gap-3.5 mt-4">
            <Button intent="primary" leftIcon={<FiShield />}>Safety</Button>
            <Button intent="danger" leftIcon={<FiTrash2 />}>Archive Note</Button>
            <Button intent="warning" leftIcon={<FiAlertTriangle />}>Caution</Button>
            <Button intent="neutral" leftIcon={<FiSettings />}>Facility</Button>
            <Button intent="purple" leftIcon={<FiCpu />}>Diagnostics</Button>
            <Button intent="pink" leftIcon={<FiLock />}>Privacy</Button>
            <Button intent="teal" leftIcon={<FiActivity />}>Telemetry</Button>
            <Button intent="indigo" leftIcon={<FiTerminal />}>Order Lab</Button>
            <Button intent="cyan" leftIcon={<FiEye />}>Inspect</Button>
          </div>
        </Card>

        {/* Loading Clinical Actions */}
        <Card>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Loading Clinical Actions</h3>
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <Button loading intent="primary">Syncing EHR...</Button>
            <Button loading intent="danger" variant="outline">Paging Team...</Button>
            <Button loading intent="neutral" variant="ghost">Loading...</Button>
            <Button loading intent="purple" variant="solid">Analyzing...</Button>
            <Button loading intent="pink" variant="outline">Signing...</Button>
            <Button loading intent="teal" variant="ghost">Connecting...</Button>
          </div>
        </Card>

        {/* Clinical Icon Buttons */}
        <Card>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Clinical Icon Buttons</h3>
          <div className="flex flex-wrap items-center gap-3.5 mt-4">
            <Button iconOnly intent="primary"><FiShield /></Button>
            <Button iconOnly intent="danger"><FiXCircle /></Button>
            <Button iconOnly intent="warning"><FiAlertTriangle /></Button>
            <Button iconOnly intent="neutral"><FiTerminal /></Button>
            <Button iconOnly intent="purple"><FiCpu /></Button>
            <Button iconOnly intent="pink"><FiLock /></Button>
            <Button iconOnly intent="teal"><FiServer /></Button>
            <Button iconOnly intent="indigo"><FiRadio /></Button>
            <Button iconOnly intent="cyan"><FiActivity /></Button>
          </div>
        </Card>

        {/* Closing & Dismiss Controls */}
        <Card>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Closing & Dismiss Controls</h3>
          <div className="flex flex-wrap items-center gap-3.5 mt-4">
            <Button intent="primary" iconOnly><IoIosClose size={28} /></Button>
            <Button intent="success" iconOnly><IoIosClose size={28} /></Button>
            <Button intent="danger" iconOnly><IoIosClose size={28} /></Button>
            <Button intent="warning" iconOnly><IoIosClose size={28} /></Button>
            <Button intent="purple" iconOnly><IoIosClose size={28} /></Button>
            <Button intent="teal" iconOnly><IoIosClose size={28} /></Button>
            <Button intent="cyan" iconOnly><IoIosClose size={28} /></Button>
          </div>
        </Card>

        {/* Rainbow Shadow Button */}
        <Card className="md:col-span-2 xl:col-span-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
            <div>
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">Highlighted Action Button</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                Clean button surface with glowing animated accent border for primary clinical CTAs
              </p>
            </div>
            <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 w-fit">
              CarePulse CTA
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <RainbowButton size="md">
              Launch Command Center
            </RainbowButton>

            <RainbowButton size="sm">
              Admit Patient
            </RainbowButton>

            <RainbowButton size="lg" rightIcon={<FiArrowRight />}>
              Open Clinical EHR
            </RainbowButton>

            <RainbowButton size="md" leftIcon={<FiZap className="text-amber-500" />}>
              Sync Telemetry
            </RainbowButton>

            <RainbowButton size="md" disabled>
              Disabled
            </RainbowButton>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ButtonUi;
