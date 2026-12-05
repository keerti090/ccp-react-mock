import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Alert, Button } from 'uilib-react';
import { AuthLayout } from '../layout/AuthLayout';
import { useAuth } from '../auth/AuthContext';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function emailError(v: string) {
  if (!v) return 'Email is required';
  if (!EMAIL_RE.test(v)) return 'Enter a valid email address';
  return '';
}

function passwordError(v: string) {
  if (!v) return 'Password is required';
  if (v.length < 8) return 'Password must be at least 8 characters';
  return '';
}

export function SignupPage() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({ email: false, password: false });
  const [errorMessage, setErrorMessage] = useState('');

  const errors = { email: emailError(email), password: passwordError(password) };
  const show = (field: keyof typeof touched) => touched[field] && !!errors[field];

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (errors.email || errors.password) {
      setTouched({ email: true, password: true });
      // Move focus to the first invalid field so keyboard and screen reader users land on the error.
      document.querySelector<HTMLInputElement>(`input[name="${errors.email ? 'email' : 'password'}"]`)?.focus();
      return;
    }
    if (signup(email, password, email.split('@')[0])) navigate('/dashboard');
    else setErrorMessage('Unable to create your account. Please try again.');
  };

  return (
    <AuthLayout title="Create an account" subtitle="Sign up to get started">
      {errorMessage && (
        <Alert
          type="Error"
          title="Sign up failed"
          description={errorMessage}
          dismissible
          onDismiss={() => setErrorMessage('')}
          sx={{ my: 2 }}
        />
      )}

      <Box component="form" noValidate onSubmit={onSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 3 }}>
        <TextField
          label="Email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          error={show('email')}
          helperText={show('email') ? errors.email : ' '}
        />
        <TextField
          label="Password"
          type="password"
          name="password"
          required
          autoComplete="new-password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
          error={show('password')}
          helperText={show('password') ? errors.password : 'At least 8 characters'}
        />
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, mt: 1 }}>
          <Button label="Cancel" type="secondary" size="medium" onClick={() => navigate('/login')} />
          <Button label="Sign Up" type="primary" size="medium" nativeType="submit" />
        </Box>
      </Box>
    </AuthLayout>
  );
}
