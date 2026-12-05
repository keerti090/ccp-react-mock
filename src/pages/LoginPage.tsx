import { useState, type FormEvent } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { Alert, Button } from 'uilib-react';
import { AuthLayout } from '../layout/AuthLayout';
import { useAuth } from '../auth/AuthContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (login(email, password)) navigate('/dashboard');
    else setError('Please enter email and password');
  };

  return (
    <AuthLayout title="Login to Stream ION" subtitle="Welcome back">
      <Box component="form" noValidate onSubmit={onSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 3 }}>
        {error && <Alert type="Error" description={error} dismissible onDismiss={() => setError('')} />}
        <TextField
          label="Email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          name="password"
          required
          autoComplete="current-password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button label="Login" type="primary" size="medium" nativeType="submit" sx={{ alignSelf: 'flex-end' }} />
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 3 }}>
        Don&apos;t have an account?{' '}
        <Link component={RouterLink} to="/signup" underline="hover" sx={{ fontWeight: 600 }}>
          Sign Up
        </Link>
      </Typography>
    </AuthLayout>
  );
}
