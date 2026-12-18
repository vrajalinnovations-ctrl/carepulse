import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import AuthLayout from '../../components/layout/auth-layout';
import Button from '../../components/ui/buttons';
import Input from '../../components/ui/input';
import { toast } from '../../context/toast-context';
import { cx, FONT_DISPLAY, ORGANIC_SURFACES } from '../../lib/ui-helpers';

export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('doctor@pulsecare.com');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error('Please enter both your email and password.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Signed in successfully. Welcome back to PulseCare!');
      navigate('/');
    }, 600);
  };

  return (
    <AuthLayout>
      <div className="mb-6">
        <h1 className={cx('text-xl sm:text-2xl font-semibold tracking-tight', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
          Welcome back
        </h1>
        <p className={cx('text-xs sm:text-sm mt-1', ORGANIC_SURFACES.textSecondary)}>
          Sign in to access your clinical dashboard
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

        <Input
          label="Password"
          type="password"
          size="md"
          variant="outline"
          required
          leadingIcon={<Lock className="w-4 h-4" />}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
        />

        <div className="flex items-center justify-between text-xs pt-0.5">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded-md border-stone-300 dark:border-stone-700 text-primary focus:ring-primary/30 accent-primary cursor-pointer"
            />
            <span className={ORGANIC_SURFACES.textSecondary}>Remember me</span>
          </label>

          <Link
            to="/forgot-password"
            className="font-medium text-primary hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          color="primary"
          size="md"
          rounded="full"
          block
          loading={isLoading}
          rightIcon={<ArrowRight className="w-4 h-4 rtl:rotate-180" />}
          className="mt-2"
        >
          {isLoading ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>

      <div className={cx('mt-6 pt-5 border-t text-center text-xs', ORGANIC_SURFACES.hairline, ORGANIC_SURFACES.textMuted)}>
        <span>Don&apos;t have an account? </span>
        <Link to="/register" className="font-semibold text-primary hover:underline">
          Create account
        </Link>
      </div>
    </AuthLayout>
  );
};

export default Login;
