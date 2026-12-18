import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ServerCrash, AlertOctagon, RefreshCw, Home, Ambulance, PhoneCall } from 'lucide-react';
import Card from '../components/ui/card';
import Badges from '../components/ui/badges';
import Button from '../components/ui/buttons';
import logoSm from '../assets/logo/logo-sm.png';
import { toast } from '../context/toast-context';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../lib/ui-helpers';

export const ServerError = () => {
  const navigate = useNavigate();
  const [isReconnecting, setIsReconnecting] = useState(false);
  const reconnectTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(reconnectTimerRef.current), []);

  const handleReconnect = () => {
    setIsReconnecting(true);
    clearTimeout(reconnectTimerRef.current);
    reconnectTimerRef.current = setTimeout(() => {
      setIsReconnecting(false);
      toast.success('Handshake re-established with secondary failover cluster #CP-TX-9083.', {
        title: 'Telemetry node reconnected',
      });
    }, 1200);
  };

  const handleEscalate = () => {
    toast.error('Emergency dispatch sent to On-Call Bio-Medical Systems Engineer (Pager: 4492).', {
      title: 'Incident escalated',
    });
  };

  return (
    <div className="relative min-h-screen w-full bg-stone-50 dark:bg-stone-950 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 via-stone-100/50 to-transparent dark:from-rose-500/10 dark:via-stone-950 dark:to-stone-950" />
        <div className="absolute -top-24 -start-24 w-80 h-80 scale-125 rounded-full bg-rose-500/15 dark:bg-rose-500/10 blur-3xl opacity-50" />
        <div className="absolute -bottom-24 -end-16 w-72 h-72 scale-125 rounded-full bg-amber-500/10 dark:bg-amber-500/10 blur-3xl opacity-40" />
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

        {/* Main 500 Card */}
        <Card
          padding="p-6 sm:p-10"
          className="w-full"
          innerClassName="flex flex-col items-center text-center"
        >
          <Badges
            variant="soft"
            color="danger"
            rounded="pill"
            size="sm"
            leftIcon={<AlertOctagon className="w-3.5 h-3.5" />}
            className="mb-5"
          >
            Code Amber · Clinical infrastructure interruption
          </Badges>

          {/* Stylized 500 Backdrop + Frosted Lens */}
          <div className="relative mb-5 select-none">
            <div className={cx('text-7xl sm:text-9xl font-bold tracking-tighter text-stone-200 dark:text-stone-800/80 leading-none tabular-nums', FONT_MONO)}>
              500
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-500 flex items-center justify-center shadow-lg shadow-rose-500/20 backdrop-blur-xl">
                <ServerCrash className="w-8 h-8" strokeWidth={1.75} />
              </div>
            </div>
          </div>

          <div className="max-w-md mx-auto space-y-2.5 mb-7">
            <h1 className={cx('text-xl sm:text-2xl font-semibold tracking-tight', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
              Hospital telemetry &amp; core gateway offline
            </h1>
            <p className={cx('text-xs sm:text-sm leading-relaxed', ORGANIC_SURFACES.textSecondary)}>
              The central clinical message bus experienced an unexpected interruption. Bedside telemetry monitors are caching vitals locally while failover nodes restore sync.
            </p>
            <div className={cx('inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs tabular-nums', FONT_MONO, ORGANIC_SURFACES.raised, ORGANIC_SURFACES.hairline, ORGANIC_SURFACES.textSecondary)}>
              Incident Ref: INC-2026-9042 · FHIR_SOCKET_ERR
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 w-full sm:w-auto">
            <Button
              color="primary"
              size="md"
              rounded="full"
              loading={isReconnecting}
              leftIcon={<RefreshCw className="w-4 h-4" />}
              onClick={handleReconnect}
              className="flex-1 sm:flex-initial"
            >
              {isReconnecting ? 'Reconnecting gateway...' : 'Retry telemetry sync'}
            </Button>

            <Button
              variant="glass"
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
              color="danger"
              size="md"
              rounded="full"
              leftIcon={<Ambulance className="w-4 h-4" />}
              onClick={() => navigate('/emergency')}
              className="flex-1 sm:flex-initial"
            >
              Emergency board
            </Button>

            <Button
              variant="soft"
              color="warning"
              size="md"
              rounded="full"
              leftIcon={<PhoneCall className="w-4 h-4" />}
              onClick={handleEscalate}
              className="flex-1 sm:flex-initial"
            >
              Escalate to IT
            </Button>
          </div>
        </Card>

        <div className={cx('mt-5 text-center text-xs tabular-nums', FONT_MONO, ORGANIC_SURFACES.textMuted)}>
          PulseCare Health Network · Failover Node #CP-TX-9083 · HTTP 500
        </div>
      </div>
    </div>
  );
};

export default ServerError;
