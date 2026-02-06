import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { theme } from '../theme/theme';
import { addExpense } from '../store/expensesSlice';
import { PageLayout, PageHeader, PageTitle } from '../components/layout/PageLayout';
import { Card, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { PeriodSelector } from '../components/PeriodSelector';
import { useExpensesByPeriod } from '../hooks/useExpensesByPeriod';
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
  color: ${theme.colors.error};
`;

const CategoryBadge = styled.span`
  display: inline-block;
  padding: 2px 8px;
  border-radius: ${theme.radii.full};
  font-size: ${theme.typography.sizes.xs};
  background: ${({ $color }) => `${$color}20`};
  color: ${({ $color }) => $color};
`;

const Empty = styled.p`
  text-align: center;
  color: ${theme.colors.textMuted};
  padding: ${theme.spacing.xl};
`;

export default function Expenses() {
  const dispatch = useDispatch();
  const { currentUser } = useAuth();
  const categories = useSelector(state => state.categories.categories);
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth());

  const expenses = useExpensesByPeriod(currentUser?.id, year, month);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      date: new Date().toISOString().slice(0, 10),
      categoryId: categories[0]?.id ?? '',
    },
  });

  const onSubmit = (data) => {
    dispatch(
      addExpense({
        userId: currentUser.id,
        amount: Number(data.amount),
        categoryId: data.categoryId,
        description: data.description,
        date: data.date,
      })
    );
    reset({ amount: '', description: '', date: new Date().toISOString().slice(0, 10), categoryId: categories[0]?.id });
  };

  const categoryOptions = categories.map(c => ({ value: c.id, label: c.name }));

  return (
    <PageLayout>
      <PageHeader>
        <PageTitle>Expenses</PageTitle>
        <PeriodSelector year={year} month={month} onYearChange={setYear} onMonthChange={setMonth} />
      </PageHeader>

      <Grid>
        <FormCard>
          <CardHeader>
            <CardTitle>Add expense</CardTitle>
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
            <Select
              label="Category"
              options={categoryOptions}
              error={errors.categoryId?.message}
              {...register('categoryId', { required: 'Select a category' })}
            />
            <Input
              label="Description"
              placeholder="Optional"
              {...register('description')}
            />
            <Input
              label="Date"
              type="date"
              error={errors.date?.message}
              {...register('date', { required: 'Date is required' })}
            />
            <Button type="submit" fullWidth>
              Add expense
            </Button>
          </Form>
        </FormCard>

        <Card>
          <CardHeader>
            <CardTitle>Expenses this period</CardTitle>
          </CardHeader>
          {expenses.length === 0 ? (
            <Empty>No expenses for this period. Add one using the form.</Empty>
          ) : (
            <List>
              {expenses.map((e) => (
                <ListItem key={e.id}>
                  <ItemInfo>
                    <ItemDesc>{e.description || 'No description'}</ItemDesc>
                    <ItemMeta>
                      {e.date} · <CategoryBadge $color={e.category?.color}>{e.category?.name}</CategoryBadge>
                    </ItemMeta>
                  </ItemInfo>
                  <ItemAmount>− ₹{Number(e.amount).toLocaleString('en-IN')}</ItemAmount>
                </ListItem>
              ))}
            </List>
          )}
        </Card>
      </Grid>
    </PageLayout>
  );
}
