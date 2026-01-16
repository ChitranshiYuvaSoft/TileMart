import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Icon from '../../components/AppIcon';

import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { loginAdmin } from '../../redux/slice/authSlice';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validateEmail = (value) => {
    if (!value) {
      return 'Email is required';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return 'Please enter a valid email address';
    }
    return null;
  };

  const validatePassword = (value) => {
    if (!value) {
      return 'Password is required';
    }
    if (value.length < 6) {
      return 'Password must be at least 6 characters';
    }
    return null;
  };

  useEffect(() => {
    if (error) {
      const errorMessage = typeof error === 'string' 
        ? error 
        : error?.message || error?.error || 'Login failed. Please try again.';
      
      setErrors({
        general: errorMessage
      });
    } else {
      setErrors({});
    }
  }, [error]);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (emailError || passwordError) {
      setErrors({
        email: emailError,
        password: passwordError
      });
      return;
    }

    setErrors({});

    try {
      const payload = {
        email,
        password
      };

      await dispatch(loginAdmin(payload)).unwrap();
      navigate('/billing');
    } catch (error) {
      const errorMessage = error?.message || error?.error || 'Login failed. Please check your credentials.';
      setErrors({
        general: errorMessage
      });
    }
  };

  const handleEmailChange = (e) => {
    const value = e?.target?.value;
    setEmail(value);
    if (errors?.email) {
      setErrors({ ...errors, email: null });
    }
    if (errors?.general) {
      setErrors({ ...errors, general: null });
    }
  };

  const handlePasswordChange = (e) => {
    const value = e?.target?.value;
    setPassword(value);
    if (errors?.password) {
      setErrors({ ...errors, password: null });
    }
    if (errors?.general) {
      setErrors({ ...errors, general: null });
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 md:p-6 lg:p-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 md:mb-10 lg:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-primary/10 rounded-2xl mb-4 md:mb-5 lg:mb-6">
            <Icon name="Grid3x3" size={40} color="var(--color-primary)" className="md:w-12 md:h-12 lg:w-14 lg:h-14" />
          </div>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2 md:mb-3">
            Welcome to TileMart
          </h1>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground">
            Secure email &amp; password login for your tile business
          </p>
        </div>

        <div className="bg-card rounded-lg md:rounded-xl lg:rounded-2xl border border-border elevation-3 p-6 md:p-8 lg:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h2 className="text-lg md:text-xl lg:text-2xl font-heading font-semibold text-card-foreground mb-2">
                Login to your account
              </h2>
              <p className="text-sm md:text-base text-muted-foreground">
                Use your registered email address and password
              </p>
            </div>

            {errors?.general && (
              <div className="p-3 md:p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                <p className="text-sm md:text-base text-destructive flex items-center gap-2">
                  <Icon name="AlertCircle" size={16} />
                  {errors.general}
                </p>
              </div>
            )}

            <div className="space-y-4">
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={handleEmailChange}
                error={errors?.email}
                required
                disabled={loading}
                className="text-base md:text-lg"
              />

              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={handlePasswordChange}
                error={errors?.password}
                required
                disabled={loading}
                className="text-base md:text-lg"
              />
            </div>

            <Button
              type="submit"
              variant="default"
              size="lg"
              fullWidth
              loading={loading}
              iconName="LogIn"
              iconPosition="right"
            >
              Login
            </Button>
            <div className='flex items-center justify-center'>
              <p className='text-xs'>Don't have a account? <span className='font-bold cursor-pointer text-blue-600' onClick={() => navigate('/register')}>Register</span></p>
            </div>

            <div className="flex items-center gap-2 p-3 md:p-4 bg-accent/10 rounded-lg border border-accent/20">
              <Icon name="Shield" size={18} className="text-accent flex-shrink-0" />
              <p className="text-xs md:text-sm text-card-foreground">
                Your credentials are encrypted and secure. Do not share your password with anyone.
              </p>
            </div>
          </form>
        </div>

        <div className="mt-6 md:mt-8 text-center">
          <p className="text-xs md:text-sm text-muted-foreground">
            By continuing, you agree to TileMart's Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;