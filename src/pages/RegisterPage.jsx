import { useState } from 'react';
import { FormInput } from '../components/common/FormInput.jsx';
import { Link } from '../components/common/Link.jsx';
import { EyeIcon, EyeOffIcon } from '../components/ui/Icons.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useNotification } from '../context/NotificationContext.jsx';
import { useRouter } from '../routes/RouterContext.jsx';
import { validateRegisterForm } from '../utils/validation.js';

export function RegisterPage() {
  const { register } = useAuth();
  const { navigate } = useRouter();
  const { success, error: notifyError } = useNotification();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setFormError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateRegisterForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const result = register(formData);
    if (!result.ok) {
      setFormError(result.error);
      notifyError(result.error);
      return;
    }

    success(`Account created! Welcome to Mercora, ${result.user.fullName}.`);
    navigate('/', { replace: true });
  };

  return (
    <section className="py-5">
      <div className="container">
        <div className="mercora-surface mercora-auth-card p-4 p-md-5">
          <h1 className="h3 fw-bold mb-1 mercora-heading-navy">
            Create Account
          </h1>
          <p className="text-secondary small mb-4">
            Create your Mercora account to manage your orders, wishlist, and profile.
          </p>

          {formError && (
            <div className="alert alert-danger py-2 px-3 small" role="alert">
              {formError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <FormInput
                id="register-name"
                label="Full Name"
                autoComplete="name"
                placeholder="Your full name"
                value={formData.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                error={errors.fullName}
              />
            </div>

            <div className="mb-3">
              <FormInput
                id="register-email"
                label="Email Address"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                error={errors.email}
              />
            </div>

            <div className="mb-3">
              <FormInput
                id="register-password"
                label="Password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Minimum 6 characters"
                className="pe-5"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                error={errors.password}
              >
                <button
                  type="button"
                  className="btn btn-link position-absolute top-50 end-0 translate-middle-y text-secondary px-3 py-1"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOffIcon size={17} /> : <EyeIcon size={17} />}
                </button>
              </FormInput>
            </div>

            <div className="mb-4">
              <FormInput
                id="register-confirm"
                label="Confirm Password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                error={errors.confirmPassword}
              />
            </div>

            <button type="submit" className="btn-mercora-primary w-100 mb-3">
              Register
            </button>
          </form>

          <p className="text-center small text-secondary mb-0">
            Already have an account?{' '}
            <Link to="/login" className="fw-semibold text-decoration-none mercora-link-primary">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
