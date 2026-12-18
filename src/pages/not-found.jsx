import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Home, Activity, FileQuestion, HelpCircle } from 'lucide-react';
import Card from '../components/ui/card';
import Badges from '../components/ui/badges';
import Button from '../components/ui/buttons';
import Input from '../components/ui/input';
import logoSm from '../assets/logo/logo-sm.png';
import { toast } from '../context/toast-context';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../lib/ui-helpers';

const QUICK_ROUTES = [
  { label: 'Overview', path: '/' },
  { label: 'Patients', path: '/patients' },
  { label: 'Emergency', path: '/emergency' },
  { label: 'Vitals', path: '/vitals' },
  { label: 'Appointments', path: '/appointments' },
];

export const NotFound = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const query = searchQuery.toLowerCase().trim();
    if (query.includes('patient')) {
      navigate('/patients');
    } else if (query.includes('emergen') || query.includes('triage') || query.includes('trauma')) {
      navigate('/emergency');
    } else if (query.includes('lab') || query.includes('result') || query.includes('test')) {
      navigate('/lab-results');
    } else if (query.includes('ward') || query.includes('bed')) {
      navigate('/wards');
    } else if (query.includes('staff') || query.includes('doctor') || query.includes('nurse')) {
      navigate('/staff');
    } else if (query.includes('vital')) {
      navigate('/vitals');
    } else if (query.includes('appoint') || query.includes('sched')) {
      navigate('/appointments');
    } else if (query.includes('pharm')) {
      navigate('/pharmacy');
    } else if (query.includes('setting')) {
      navigate('/settings');
    } else {
      navigate('/');
    }
  };

  const handleReportMissing = () => {
    toast.info('Route ticket #INC-8092 dispatched to Hospital Health IT & PACS Systems Support.', {
      title: 'Missing route dispatched',
    });
  };

  return (
    <div className="relative min-h-screen w-full bg-stone-50 dark:bg-stone-950 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-stone-100/50 to-transparent dark:from-primary/10 dark:via-stone-950 dark:to-stone-950" />
        <div className="absolute -top-24 -start-24 w-80 h-80 scale-125 rounded-full bg-primary/15 dark:bg-primary/10 blur-3xl opacity-50" />
        <div className="absolute -bottom-24 -end-16 w-72 h-72 scale-125 rounded-full bg-primary/10 dark:bg-primary/10 blur-3xl opacity-40" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 w-full max-w-2xl flex flex-col items-center">
        {/* Brand Header */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-3 mb-6 select-none cursor-pointer focus:outline-none"
        >
          <img src={logoSm} alt="PulseCare Logo" className="w-9 h-9 object-contain" />
          <div className="text-start">
            <div className={cx('text-base font-semibold tracking-tight leading-tight', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
              PulseCare Hospital
            </div>
            <div className={cx('text-xs font-medium', ORGANIC_SURFACES.textMuted)}>
              Clinical Telemetry Network
            </div>
          </div>
        </button>

        {/* Main 404 Card */}
        <Card
          padding="p-6 sm:p-10"
          className="w-full"
          innerClassName="flex flex-col items-center text-center"
        >
          <Badges
            variant="soft"
            color="warning"
            rounded="pill"
            size="sm"
            leftIcon={<FileQuestion className="w-3.5 h-3.5" />}
            className="mb-5"
          >
            Code 404 · Unresolved clinical route
          </Badges>

          {/* Stylized 404 Backdrop + Frosted Lens */}
          <div className="relative mb-5 select-none">
            <div className={cx('text-7xl sm:text-9xl font-bold tracking-tighter text-stone-200 dark:text-stone-800/80 leading-none tabular-nums', FONT_MONO)}>
              404
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/15 border border-primary/30 text-primary flex items-center justify-center shadow-lg shadow-primary/20 backdrop-blur-xl">
                <Activity className="w-8 h-8" strokeWidth={1.75} />
              </div>
            </div>
          </div>

          <div className="max-w-md mx-auto space-y-2 mb-6">
            <h1 className={cx('text-xl sm:text-2xl font-semibold tracking-tight', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
              Clinical record or route not located
            </h1>
            <p className={cx('text-xs sm:text-sm leading-relaxed', ORGANIC_SURFACES.textSecondary)}>
              The requested electronic chart, subsystem route, or department module does not exist or has moved within the hospital network.
            </p>
          </div>

          {/* Search & Quick Jump */}
          <form onSubmit={handleSearchSubmit} className="w-full max-w-md mx-auto mb-5">
            <div className="flex items-center gap-2">
              <Input
                type="search"
                size="sm"
                variant="outline"
                clearable
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Jump to department (e.g. emergency, lab, patients)..."
                className="flex-1"
              />
              <Button type="submit" color="primary" size="sm" rounded="full" className="shrink-0">
                Locate
              </Button>
            </div>
          </form>

          {/* Quick Destination Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mb-7">
            {QUICK_ROUTES.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
                className={cx(
                  'px-3 py-1 rounded-full text-xs font-medium border cursor-pointer transition duration-150 bg-white/40 dark:bg-white/5 hover:bg-primary/15 hover:text-primary hover:border-primary/30',
                  ORGANIC_SURFACES.hairline,
                  ORGANIC_SURFACES.textSecondary
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 w-full sm:w-auto">
            <Button
              variant="glass"
              size="md"
              rounded="full"
              leftIcon={<ArrowLeft className="w-4 h-4 rtl:rotate-180" />}
              onClick={() => navigate(-1)}
              className="flex-1 sm:flex-initial"
            >
              Previous station
            </Button>

            <Button
              color="primary"
              size="md"
              rounded="full"
              leftIcon={<Home className="w-4 h-4" />}
              onClick={() => navigate('/')}
              className="flex-1 sm:flex-initial"
            >
              Command center
            </Button>

            <Button
              variant="soft"
              color="warning"
              size="md"
              rounded="full"
              leftIcon={<HelpCircle className="w-4 h-4" />}
              onClick={handleReportMissing}
              className="flex-1 sm:flex-initial"
            >
              Report missing
            </Button>
          </div>
        </Card>

        <div className={cx('mt-5 text-center text-xs tabular-nums', FONT_MONO, ORGANIC_SURFACES.textMuted)}>
          PulseCare Health Network · Facility Node #CP-TX-9082 · HTTP 404
        </div>
      </div>
    </div>
  );
};

export default NotFound;
