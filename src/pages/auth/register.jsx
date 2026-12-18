import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import AuthLayout from '../../components/layout/auth-layout';
import Modal from '../../components/ui/modals';
import Button from '../../components/ui/buttons';
import Input from '../../components/ui/input';
import { toast } from '../../context/toast-context';
import { cx, FONT_DISPLAY, ORGANIC_SURFACES } from '../../lib/ui-helpers';

export const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [legalModal, setLegalModal] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      toast.error('Please fill in all required fields.');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match. Please re-enter.');
      return;
    }

    if (!agreeTerms) {
      toast.error('Please agree to the Terms of Service to continue.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Account created successfully! Welcome to PulseCare.');
      navigate('/');
    }, 600);
  };

  const legalModalNode = (
    <Modal
      open={Boolean(legalModal)}
      onClose={() => setLegalModal(null)}
      title={legalModal === 'privacy' ? 'PulseCare Privacy & HIPAA Policy' : 'PulseCare Clinical Terms of Service'}
      description="Clinical portal compliance and data governance summary"
      size="md"
      color="primary"
      variant="glass"
      primaryAction={{
        label: 'Close',
        onClick: () => setLegalModal(null),
      }}
    >
      <div className={cx('space-y-3 text-xs leading-relaxed', ORGANIC_SURFACES.textSecondary)}>
        {legalModal === 'privacy' ? (
          <>
            <p>
              PulseCare is designed for HIPAA-aligned clinical operations workflows. Patient health records, telemetry waveforms, and audit trails must be served over encrypted TLS channels in production deployments.
            </p>
            <p>
              All demo records bundled in this workspace use synthetic placeholder identities and contain no real Protected Health Information (PHI).
            </p>
          </>
        ) : (
          <>
            <p>
              Access to the PulseCare Clinical Portal is restricted to authorized healthcare providers, clinical administrators, and biomedical operations staff.
            </p>
            <p>
              All patient chart actions, prescription verifications, and emergency code broadcasts are subject to facility audit logging and role-based access policies.
            </p>
          </>
        )}
      </div>
    </Modal>
  );

  return (
    <AuthLayout afterCard={legalModalNode}>
      <div className="mb-5">
        <h1 className={cx('text-xl sm:text-2xl font-semibold tracking-tight', FONT_DISPLAY, ORGANIC_SURFACES.textPrimary)}>
          Create an account
        </h1>
        <p className={cx('text-xs sm:text-sm mt-1', ORGANIC_SURFACES.textSecondary)}>
          Register for authorized clinical workspace access
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <Input
          label="Full name"
          type="text"
          size="md"
          variant="outline"
          required
          leadingIcon={<User className="w-4 h-4" />}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Dr. Sarah Jenkins"
        />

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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Password"
            type="password"
            size="md"
            variant="outline"
            required
            leadingIcon={<Lock className="w-4 h-4" />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create password"
          />

          <Input
            label="Confirm password"
            type="password"
            size="md"
            variant="outline"
            required
            leadingIcon={<Lock className="w-4 h-4" />}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm password"
          />
        </div>

        <label className="flex items-start gap-2 cursor-pointer select-none text-xs pt-1">
          <input
            type="checkbox"
            checked={agreeTerms}
            onChange={(e) => setAgreeTerms(e.target.checked)}
            className="w-4 h-4 mt-0.5 rounded-md border-stone-300 dark:border-stone-700 text-primary focus:ring-primary/30 accent-primary cursor-pointer shrink-0"
          />
          <span className={cx('leading-relaxed', ORGANIC_SURFACES.textSecondary)}>
            I agree to the{' '}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setLegalModal('terms');
              }}
              className="text-primary font-medium hover:underline cursor-pointer"
            >
              Terms of Service
            </button>{' '}
            and{' '}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setLegalModal('privacy');
              }}
              className="text-primary font-medium hover:underline cursor-pointer"
            >
              Privacy Policy
            </button>
            .
          </span>
        </label>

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
          {isLoading ? 'Creating account...' : 'Create account'}
        </Button>
      </form>

      <div className={cx('mt-5 pt-4 border-t text-center text-xs', ORGANIC_SURFACES.hairline, ORGANIC_SURFACES.textMuted)}>
        <span>Already have an account? </span>
        <Link to="/login" className="font-semibold text-primary hover:underline">
          Sign in
        </Link>
      </div>
    </AuthLayout>
  );
};

export default Register;
