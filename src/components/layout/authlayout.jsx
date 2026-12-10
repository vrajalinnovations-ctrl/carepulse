import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Card from '../ui/card';
import logoSm from '../../assets/logo/logo-sm.png';

/**
 * Shared centered card layout for authentication and verification routes.
 */
export default function AuthLayout({
  children,
  backTo = '/',
  backLabel = 'Back to Dashboard',
  afterCard = null,
}) {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full bg-slate-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/20 dark:bg-primary/25 blur-3xl" />
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-teal-500/15 dark:bg-teal-500/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-emerald-500/15 dark:bg-emerald-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-teal-500/5 dark:from-primary/10 dark:via-transparent dark:to-teal-500/10" />
      </div>

      <div className="relative z-10 w-full max-w-md flex flex-col items-center">
        <div className="w-full mb-4 flex items-center justify-start">
          <button
            type="button"
            onClick={() => navigate(backTo)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-zinc-400 hover:text-primary dark:hover:text-primary transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} className="rtl:rotate-180" />
            <span>{backLabel}</span>
          </button>
        </div>

        <div
          className="flex items-center gap-2.5 mb-6 select-none cursor-pointer"
          onClick={() => navigate('/')}
        >
          <img src={logoSm} alt="CarePulse Logo" className="w-10 h-10 rounded-xl object-contain" />
          <div className="text-start">
            <div className="text-base font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              CarePulse
            </div>
            <div className="text-xs text-slate-500 dark:text-zinc-400 font-medium">
              Clinical Health Portal
            </div>
          </div>
        </div>

        <Card className="w-full p-6 sm:p-8">{children}</Card>

        <div className="mt-6 text-center text-xs text-slate-400 dark:text-zinc-500">
          <span>CarePulse Health System · Secure Clinical Access</span>
        </div>
      </div>

      {afterCard}
    </div>
  );
}
