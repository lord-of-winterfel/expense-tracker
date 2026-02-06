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

const StyledSelect = styled.select`
  width: 100%;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.typography.sizes.base};
  color: ${theme.colors.text};
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  min-height: 44px;
  cursor: pointer;
  transition: border-color ${theme.transitions.fast};

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
  }

  ${({ $error }) => $error && `border-color: ${theme.colors.error};`}
`;

const ErrorText = styled.span`
  font-size: ${theme.typography.sizes.xs};
  color: ${theme.colors.error};
`;

export const Select = forwardRef(function Select({ label, error, id, options = [], ...props }, ref) {
  const selectId = id || `select-${Math.random().toString(36).slice(2, 9)}`;
  return (
    <Wrapper>
      {label && <Label htmlFor={selectId}>{label}</Label>}
      <StyledSelect ref={ref} id={selectId} $error={!!error} {...props}>
        {options.map(opt =>
          typeof opt === 'object' ? (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ) : (
            <option key={opt} value={opt}>
              {opt}
            </option>
          )
        )}
      </StyledSelect>
      {error && <ErrorText>{error}</ErrorText>}
    </Wrapper>
  );
});
