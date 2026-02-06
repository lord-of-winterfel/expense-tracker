import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { theme } from '../theme/theme';
import { addIncome } from '../store/incomeSlice';
import { PageLayout, PageHeader, PageTitle } from '../components/layout/PageLayout';
import { Card, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { PeriodSelector } from '../components/PeriodSelector';
import { useIncomeByPeriod } from '../hooks/useIncomeByPeriod';
import { useAuth } from '../hooks/useAuth';

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const FormCard = styled(Card)`
  height: fit-content;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

const ListItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.md};
  background: ${theme.colors.background};
  border-radius: ${theme.radii.md};
  border: 1px solid ${theme.colors.borderLight};
  flex-wrap: wrap;
  gap: ${theme.spacing.sm};
`;

const ItemInfo = styled.div`
  flex: 1;
  min-width: 120px;
`;

const ItemDesc = styled.span`
  font-weight: ${theme.typography.weights.medium};
  color: ${theme.colors.text};
  display: block;
  font-size: ${theme.typography.sizes.sm};
`;

const ItemMeta = styled.span`
  font-size: ${theme.typography.sizes.xs};
  color: ${theme.colors.textSecondary};
`;

const ItemAmount = styled.span`
  font-family: ${theme.typography.fontMono};
  font-weight: ${theme.typography.weights.semibold};
  color: ${theme.colors.success};
`;

const Empty = styled.p`
  text-align: center;
  color: ${theme.colors.textMuted};
  padding: ${theme.spacing.xl};
`;

export default function Income() {
  const dispatch = useDispatch();
  const { currentUser } = useAuth();
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth());

  const income = useIncomeByPeriod(currentUser?.id, year, month);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      date: new Date().toISOString().slice(0, 10),
    },
  });

  const onSubmit = (data) => {
    dispatch(
      addIncome({
        userId: currentUser.id,
        amount: Number(data.amount),
        source: data.source,
        date: data.date,
      })
    );
    reset({ amount: '', source: 'Income', date: new Date().toISOString().slice(0, 10) });
  };

  return (
    <PageLayout>
      <PageHeader>
        <PageTitle>Income</PageTitle>
        <PeriodSelector year={year} month={month} onYearChange={setYear} onMonthChange={setMonth} />
      </PageHeader>

      <Grid>
        <FormCard>
          <CardHeader>
            <CardTitle>Add income</CardTitle>
          </CardHeader>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <Input
              label="Amount (₹)"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              error={errors.amount?.message}
              {...register('amount', { required: 'Amount is required', min: { value: 0.01, message: 'Must be positive' } })}
            />
            <Input
              label="Source"
              placeholder="e.g. Salary, Freelance"
              error={errors.source?.message}
              {...register('source', { required: 'Source is required' })}
            />
            <Input
              label="Date"
              type="date"
              error={errors.date?.message}
              {...register('date', { required: 'Date is required' })}
            />
            <Button type="submit" fullWidth>
              Add income
            </Button>
          </Form>
        </FormCard>

        <Card>
          <CardHeader>
            <CardTitle>Income this period</CardTitle>
          </CardHeader>
          {income.length === 0 ? (
            <Empty>No income for this period. Add one using the form.</Empty>
          ) : (
            <List>
              {income.map((i) => (
                <ListItem key={i.id}>
                  <ItemInfo>
                    <ItemDesc>{i.source}</ItemDesc>
                    <ItemMeta>{i.date}</ItemMeta>
                  </ItemInfo>
                  <ItemAmount>+ ₹{Number(i.amount).toLocaleString('en-IN')}</ItemAmount>
                </ListItem>
              ))}
            </List>
          )}
        </Card>
      </Grid>
    </PageLayout>
  );
}
