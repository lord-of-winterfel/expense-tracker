import styled from 'styled-components';
import { theme } from '../../theme/theme';

const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  font-size: ${theme.typography.sizes.sm};
  font-weight: ${theme.typography.weights.medium};
  border-radius: ${theme.radii.md};
  transition: all ${theme.transitions.fast};
  min-height: 44px;
  white-space: nowrap;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  ${({ variant }) => {
    switch (variant) {
      case 'primary':
        return `
          background: ${theme.colors.primary};
          color: white;
          box-shadow: ${theme.shadows.sm};
          &:hover:not(:disabled) {
            background: ${theme.colors.primaryDark};
            box-shadow: ${theme.shadows.md};
          }
        `;
      case 'secondary':
        return `
          background: ${theme.colors.surface};
          color: ${theme.colors.text};
          border: 1px solid ${theme.colors.border};
          &:hover:not(:disabled) {
            background: ${theme.colors.borderLight};
            border-color: ${theme.colors.primary};
            color: ${theme.colors.primary};
          }
        `;
      case 'ghost':
        return `
          background: transparent;
          color: ${theme.colors.textSecondary};
          &:hover:not(:disabled) {
            background: ${theme.colors.borderLight};
            color: ${theme.colors.text};
          }
        `;
      case 'danger':
        return `
          background: ${theme.colors.error};
          color: white;
          &:hover:not(:disabled) {
            filter: brightness(1.1);
          }
        `;
      default:
        return `
          background: ${theme.colors.primary};
          color: white;
          &:hover:not(:disabled) {
            background: ${theme.colors.primaryDark};
          }
        `;
    }
  }}

  ${({ fullWidth }) => fullWidth && 'width: 100%;'}
  ${({ size }) =>
    size === 'small' &&
    `
    padding: ${theme.spacing.xs} ${theme.spacing.md};
    min-height: 36px;
    font-size: ${theme.typography.sizes.xs};
  `}
`;

export function Button({ children, variant = 'primary', fullWidth, size, ...props }) {
  return (
    <StyledButton variant={variant} fullWidth={fullWidth} size={size} {...props}>
      {children}
    </StyledButton>
  );
}
