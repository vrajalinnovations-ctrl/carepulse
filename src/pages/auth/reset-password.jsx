import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, CheckCircle2, ArrowRight } from 'lucide-react';
import AuthLayout from '../../components/layout/auth-layout';
import Button from '../../components/ui/buttons';
import Input from '../../components/ui/input';
import { toast } from '../../context/toast-context';
import { cx, FONT_DISPLAY, ORGANIC_SURFACES } from '../../lib/ui-helpers';

export const ResetPassword = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!password.trim() || !confirmPassword.trim()) {
      toast.error('Please fill in both password fields.');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match. Please try again.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      toast.success('Your password has been successfully updated!');
    }, 600);
  };

  return (
    <AuthLayout backTo="/login" backLabel="Back to Sign In">
      {isSuccess ? (
        <div className="text-center py-3 space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/25 text-emerald-500 flex items-center justify-center">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <h2 className={cx('text-xl font-semibold', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
              Password updated
            </h2>
            <p className={cx('text-xs sm:text-sm mt-1.5 leading-relaxed', ORGANIC_SURFACES.textSecondary)}>
              Your account credentials have been refreshed. Sign in with your updated password.
            </p>
          </div>
          <div className={cx('pt-4 border-t', ORGANIC_SURFACES.hairline)}>
            <Button
              color="primary"
              size="md"
              rounded="full"
              block
              onClick={() => navigate('/login')}
            >
              Sign in now
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <h1 className={cx('text-xl sm:text-2xl font-semibold tracking-tight', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
              Reset password
            </h1>
            <p className={cx('text-xs sm:text-sm mt-1', ORGANIC_SURFACES.textSecondary)}>
              Choose a new clinical portal password
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="New password"
              type="password"
              size="md"
              variant="outline"
              required
              leadingIcon={<Lock className="w-4 h-4" />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password"
            />

            <Input
              label="Confirm new password"
              type="password"
              size="md"
              variant="outline"
              required
              leadingIcon={<Lock className="w-4 h-4" />}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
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
              {isLoading ? 'Updating password...' : 'Update password'}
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

export default ResetPassword;
