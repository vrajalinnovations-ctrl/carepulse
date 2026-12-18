import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MailCheck, RotateCcw, ArrowRight } from 'lucide-react';
import AuthLayout from '../../components/layout/auth-layout';
import Button from '../../components/ui/buttons';
import Input from '../../components/ui/input';
import { toast } from '../../context/toast-context';
import { cx, FONT_DISPLAY, FONT_MONO, ORGANIC_SURFACES } from '../../lib/ui-helpers';

export const VerifyEmail = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!code.trim() || code.length < 4) {
      toast.error('Please enter the verification code sent to your email.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Email verified successfully! Welcome to PulseCare.');
      navigate('/');
    }, 600);
  };

  const handleResend = () => {
    setIsResending(true);
    setTimeout(() => {
      setIsResending(false);
      toast.info('A new verification code has been dispatched to your email.');
    }, 800);
  };

  return (
    <AuthLayout backTo="/login" backLabel="Back to Sign In">
      <div className="mb-6 text-center">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/15 border border-primary/25 text-primary flex items-center justify-center">
          <MailCheck size={22} />
        </div>
        <h1 className={cx('text-xl sm:text-2xl font-semibold tracking-tight', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
          Verify your email
        </h1>
        <p className={cx('text-xs sm:text-sm mt-1', ORGANIC_SURFACES.textSecondary)}>
          Enter the 6-digit verification code sent to your clinical email address
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="text"
          maxLength={6}
          required
          size="lg"
          variant="outline"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/[^0-9a-zA-Z]/g, ''))}
          placeholder="0 0 0 0 0 0"
          inputClassName={cx('text-center tracking-widest text-lg sm:text-xl font-semibold tabular-nums', FONT_MONO)}
        />

        <Button
          type="submit"
          color="primary"
          size="md"
          rounded="full"
          block
          loading={isLoading}
          rightIcon={<ArrowRight className="w-4 h-4 rtl:rotate-180" />}
        >
          {isLoading ? 'Verifying code...' : 'Verify & continue'}
        </Button>
      </form>

      <div className={cx('mt-6 pt-5 border-t flex items-center justify-between text-xs', ORGANIC_SURFACES.hairline, ORGANIC_SURFACES.textMuted)}>
        <span>Didn&apos;t receive the email?</span>
        <button
          type="button"
          onClick={handleResend}
          disabled={isResending}
          className="font-semibold text-primary hover:underline inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
        >
          <RotateCcw size={13} />
          <span>{isResending ? 'Resending...' : 'Resend code'}</span>
        </button>
      </div>
    </AuthLayout>
  );
};

export default VerifyEmail;
