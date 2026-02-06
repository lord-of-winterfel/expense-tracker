import styled from 'styled-components';
import { Outlet } from 'react-router-dom';
import { theme } from '../../theme/theme';
import { Navbar } from './Navbar';

const LayoutWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: ${theme.colors.background};
`;

const Main = styled.main`
  flex: 1;
  padding-top: ${theme.spacing.lg};
`;

export function AppLayout() {
  return (
    <LayoutWrapper>
      <Navbar />
      <Main>
        <Outlet />
      </Main>
    </LayoutWrapper>
  );
}
