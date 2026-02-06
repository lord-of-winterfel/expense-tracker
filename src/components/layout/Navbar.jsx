import styled from 'styled-components';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { theme } from '../../theme/theme';
import { Button } from '../ui/Button';
import { logout } from '../../store/authSlice';

const Nav = styled.nav`
  background: ${theme.colors.surface};
  border-bottom: 1px solid ${theme.colors.border};
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: ${theme.shadows.sm};
`;

const NavInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${theme.spacing.md};
  flex-wrap: wrap;
`;

const Logo = styled(Link)`
  font-size: ${theme.typography.sizes.xl};
  font-weight: ${theme.typography.weights.bold};
  color: ${theme.colors.primary};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  flex-wrap: wrap;

  a {
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    border-radius: ${theme.radii.md};
    font-size: ${theme.typography.sizes.sm};
    font-weight: ${theme.typography.weights.medium};
    color: ${theme.colors.textSecondary};
    transition: color ${theme.transitions.fast}, background ${theme.transitions.fast};

    &:hover {
      color: ${theme.colors.primary};
      background: ${theme.colors.primary}10;
    }

    &.active {
      color: ${theme.colors.primary};
      background: ${theme.colors.primary}12;
      font-weight: ${theme.typography.weights.semibold};
    }
  }
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  flex-wrap: wrap;
`;

const UserName = styled.span`
  font-size: ${theme.typography.sizes.sm};
  color: ${theme.colors.textSecondary};
  display: none;

  @media (min-width: ${theme.breakpoints.sm}) {
    display: inline;
  }
`;

export function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentUser = useSelector(state => state.auth.currentUser);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <Nav>
      <NavInner>
        <Logo to="/dashboard">💰 Expense Tracker</Logo>
        <NavLinks>
          <NavLink to="/dashboard" end>Dashboard</NavLink>
          <NavLink to="/expenses">Expenses</NavLink>
          <NavLink to="/income">Income</NavLink>
          <NavLink to="/categories">Categories</NavLink>
        </NavLinks>
        <UserSection>
          <UserName>Hi, {currentUser?.name}</UserName>
          <Button variant="ghost" size="small" onClick={handleLogout}>
            Logout
          </Button>
        </UserSection>
      </NavInner>
    </Nav>
  );
}
