import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import AuthLayout from '../../components/layout/auth-layout';
import Button from '../../components/ui/buttons';
import Input from '../../components/ui/input';
import { toast } from '../../context/toast-context';
import { cx, FONT_DISPLAY, ORGANIC_SURFACES } from '../../lib/ui-helpers';

export const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error('Please enter your email address.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      toast.success('Password reset link sent to your email!');
    }, 600);
  };

  return (
    <AuthLayout backTo="/login" backLabel="Back to Sign In">
      {isSubmitted ? (
        <div className="text-center py-3 space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/25 text-emerald-500 flex items-center justify-center">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <h2 className={cx('text-xl font-semibold', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
              Check your inbox
            </h2>
            <p className={cx('text-xs sm:text-sm mt-1.5 leading-relaxed', ORGANIC_SURFACES.textSecondary)}>
              We&apos;ve sent recovery instructions to{' '}
              <span className={cx('font-semibold', ORGANIC_SURFACES.textPrimary)}>{email}</span>.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsSubmitted(false)}
            className="text-xs font-semibold text-primary hover:underline cursor-pointer"
          >
            Click here to resend
          </button>

          <div className={cx('pt-4 border-t', ORGANIC_SURFACES.hairline)}>
            <Button
              color="primary"
              size="md"
              rounded="full"
              block
              onClick={() => navigate('/login')}
            >
              Return to sign in
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <h1 className={cx('text-xl sm:text-2xl font-semibold tracking-tight', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
              Forgot password?
            </h1>
            <p className={cx('text-xs sm:text-sm mt-1', ORGANIC_SURFACES.textSecondary)}>
              Enter your clinical email address to receive recovery instructions
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email address"
              type="email"
              size="md"
              variant="outline"
              required
              leadingIcon={<Mail className="w-4 h-4" />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@pulsecare.com"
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
              {isLoading ? 'Sending reset link...' : 'Send reset link'}
            </Button>
          </form>

          <div className={cx('mt-6 pt-5 border-t text-center text-xs', ORGANIC_SURFACES.hairline, ORGANIC_SURFACES.textMuted)}>
            <Link to="/login" className="font-semibold text-primary hover:underline">
              Return to sign in
            </Link>
          </div>
        </>
      )}
    </AuthLayout>
  );
};

export default ForgotPassword;
