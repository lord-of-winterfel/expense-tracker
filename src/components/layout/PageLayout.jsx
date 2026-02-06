import styled from 'styled-components';
import { theme } from '../../theme/theme';

export const PageLayout = styled.main`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${theme.spacing.lg};
  min-height: 100vh;

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.md};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
  }
`;

export const PageHeader = styled.header`
  margin-bottom: ${theme.spacing.xl};
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${theme.spacing.md};
`;

export const PageTitle = styled.h1`
  font-size: clamp(${theme.typography.sizes.xl}, 4vw, ${theme.typography.sizes['3xl']});
  font-weight: ${theme.typography.weights.bold};
  color: ${theme.colors.text};
`;
