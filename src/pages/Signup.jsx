import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { theme } from '../theme/theme';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.lg};
  background: linear-gradient(135deg, ${theme.colors.background} 0%, ${theme.colors.primary}08 100%);
`;

const Card = styled.div`
  width: 100%;
  max-width: 420px;
  background: ${theme.colors.surface};
  border-radius: ${theme.radii.xl};
  box-shadow: ${theme.shadows.xl};
  padding: ${theme.spacing.xxl};
  border: 1px solid ${theme.colors.borderLight};
`;

const Title = styled.h1`
  font-size: ${theme.typography.sizes['2xl']};
  font-weight: ${theme.typography.weights.bold};
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.xs};
  text-align: center;
`;

const Subtitle = styled.p`
  font-size: ${theme.typography.sizes.sm};
  color: ${theme.colors.textSecondary};
  text-align: center;
  margin-bottom: ${theme.spacing.xl};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

const Footer = styled.p`
  text-align: center;
  margin-top: ${theme.spacing.lg};
  font-size: ${theme.typography.sizes.sm};
  color: ${theme.colors.textSecondary};

  a {
    color: ${theme.colors.primary};
    font-weight: ${theme.typography.weights.medium};
    &:hover {
      text-decoration: underline;
    }
  }
`;

const Logo = styled.span`
  font-size: 3rem;
  display: block;
  text-align: center;
  margin-bottom: ${theme.spacing.sm};
`;

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = (data) => {
    if (data.password !== data.confirmPassword) {
      setError('confirmPassword', { message: 'Passwords do not match' });
      return;
    }
    signup(data.name, data.email, data.password);
    const user = JSON.parse(localStorage.getItem('expense_tracker_current_user') || 'null');
    if (!user) {
      setError('root', { message: 'An account with this email already exists' });
      return;
    }
    navigate('/dashboard');
  };

  return (
    <Container>
      <Card>
        <Logo>💰</Logo>
        <Title>Create account</Title>
        <Subtitle>Start tracking your expenses</Subtitle>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Input
            label="Full name"
            placeholder="John Doe"
            error={errors.name?.message}
            {...register('name', { required: 'Name is required' })}
          />
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email',
              },
            })}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register('password', {
              required: 'Password is required',
              minLength: { value: 6, message: 'At least 6 characters' },
            })}
          />
          <Input
            label="Confirm password"
            type="password"
            placeholder="••••••••"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword', { required: 'Please confirm password' })}
          />
          {errors.root?.message && (
            <p style={{ color: theme.colors.error, fontSize: theme.typography.sizes.sm }}>
              {errors.root.message}
            </p>
          )}
          <Button type="submit" fullWidth disabled={isSubmitting}>
            Sign up
          </Button>
        </Form>
        <Footer>
          Already have an account? <Link to="/login">Sign in</Link>
        </Footer>
      </Card>
    </Container>
  );
}
