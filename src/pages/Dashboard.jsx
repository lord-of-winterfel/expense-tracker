import { useState } from 'react';
import { useSelector } from 'react-redux';
import styled from 'styled-components';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { theme } from '../theme/theme';
import { PageLayout, PageHeader, PageTitle } from '../components/layout/PageLayout';
import { Card, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useExpenseSummary } from '../hooks/useExpenseSummary';
import { PeriodSelector } from '../components/PeriodSelector';
import { exportExpensesToExcel } from '../utils/exportToExcel';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.xl};
`;

const StatCard = styled(Card)`
  padding: ${theme.spacing.lg};
  border-left: 4px solid ${({ $color }) => $color || theme.colors.primary};
`;

const StatLabel = styled.span`
  font-size: ${theme.typography.sizes.sm};
  color: ${theme.colors.textSecondary};
  display: block;
  margin-bottom: ${theme.spacing.xs};
`;

const StatValue = styled.span`
  font-size: ${theme.typography.sizes['2xl']};
  font-weight: ${theme.typography.weights.bold};
  color: ${theme.colors.text};
  font-family: ${theme.typography.fontMono};
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing.xl};
  margin-bottom: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const ChartCard = styled(Card)`
  min-height: 320px;
  display: flex;
  flex-direction: column;
`;

const ChartWrapper = styled.div`
  flex: 1;
  min-height: 280px;
  width: 100%;
`;

export default function Dashboard() {
  const currentUser = useSelector(state => state.auth.currentUser);
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth());

  const { totalExpenses, totalIncome, balance, categoryBreakdown, expenses } = useExpenseSummary(
    currentUser?.id,
    year,
    month
  );

  const barData = categoryBreakdown.map(c => ({
    name: c.name.length > 10 ? c.name.slice(0, 10) + '…' : c.name,
    fullName: c.name,
    amount: c.total,
  }));

  const pieData = categoryBreakdown.map(c => ({
    name: c.name,
    value: c.total,
    color: c.color || theme.colors.primary,
  }));

  const handleExport = () => {
    exportExpensesToExcel(expenses, [], `expenses-${year}-${month + 1}`);
  };

  return (
    <PageLayout>
      <PageHeader>
        <PageTitle>Dashboard</PageTitle>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: theme.spacing.sm, alignItems: 'center' }}>
          <PeriodSelector
            year={year}
            month={month}
            onYearChange={setYear}
            onMonthChange={setMonth}
          />
          <Button variant="secondary" size="small" onClick={handleExport}>
            Export Excel
          </Button>
        </div>
      </PageHeader>

      <Grid>
        <StatCard $color={theme.colors.primary}>
          <StatLabel>Total Income</StatLabel>
          <StatValue>₹{totalIncome.toLocaleString('en-IN')}</StatValue>
        </StatCard>
        <StatCard $color={theme.colors.error}>
          <StatLabel>Total Expenses</StatLabel>
          <StatValue>₹{totalExpenses.toLocaleString('en-IN')}</StatValue>
        </StatCard>
        <StatCard $color={balance >= 0 ? theme.colors.success : theme.colors.warning}>
          <StatLabel>Balance</StatLabel>
          <StatValue>₹{balance.toLocaleString('en-IN')}</StatValue>
        </StatCard>
      </Grid>

      <ChartsGrid>
        <ChartCard>
          <CardHeader>
            <CardTitle>Expenses by category</CardTitle>
          </CardHeader>
          <ChartWrapper>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.colors.border} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${v}`} />
                <Tooltip
                  formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Amount']}
                  labelFormatter={(_, payload) => payload[0]?.payload?.fullName}
                />
                <Bar dataKey="amount" fill={theme.colors.primary} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartWrapper>
        </ChartCard>
        <ChartCard>
          <CardHeader>
            <CardTitle>Spending distribution</CardTitle>
          </CardHeader>
          <ChartWrapper>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: theme.colors.textMuted }}>
                No data for this period
              </div>
            )}
          </ChartWrapper>
        </ChartCard>
      </ChartsGrid>
    </PageLayout>
  );
}
