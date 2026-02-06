import { forwardRef } from 'react';
import styled from 'styled-components';
import { theme } from '../../theme/theme';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  width: 100%;
`;

const Label = styled.label`
  font-size: ${theme.typography.sizes.sm};
  font-weight: ${theme.typography.weights.medium};
  color: ${theme.colors.text};
`;

const StyledInput = styled.input`
  width: 100%;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.typography.sizes.base};
  color: ${theme.colors.text};
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  transition: border-color ${theme.transitions.fast}, box-shadow ${theme.transitions.fast};
  min-height: 44px;

  &::placeholder {
    color: ${theme.colors.textMuted};
  }

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px ${theme.colors.primary}20;
  }

  &:disabled {
    background: ${theme.colors.borderLight};
    cursor: not-allowed;
    opacity: 0.8;
  }

  ${({ $error }) =>
    $error &&
    `
    border-color: ${theme.colors.error};
    &:focus {
      border-color: ${theme.colors.error};
      box-shadow: 0 0 0 3px ${theme.colors.error}20;
    }
  `}
`;

const ErrorText = styled.span`
  font-size: ${theme.typography.sizes.xs};
  color: ${theme.colors.error};
`;

export const Input = forwardRef(function Input({ label, error, id, ...props }, ref) {
  const inputId = id || `input-${Math.random().toString(36).slice(2, 9)}`;
  return (
    <Wrapper>
      {label && <Label htmlFor={inputId}>{label}</Label>}
      <StyledInput ref={ref} id={inputId} $error={!!error} {...props} />
      {error && <ErrorText>{error}</ErrorText>}
    </Wrapper>
  );
});
