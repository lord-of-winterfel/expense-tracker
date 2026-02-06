import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { theme } from '../theme/theme';
import { addCategory, removeCategory } from '../store/categoriesSlice';
import { PageLayout, PageHeader, PageTitle } from '../components/layout/PageLayout';
import { Card, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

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

const ColorGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: ${theme.spacing.xs};
`;

const ColorOption = styled.button`
  width: 36px;
  height: 36px;
  border-radius: ${theme.radii.full};
  background: ${({ $color }) => $color};
  border: 2px solid ${({ $selected }) => ($selected ? theme.colors.primary : 'transparent')};
  cursor: pointer;
  transition: transform ${theme.transitions.fast};
  &:hover {
    transform: scale(1.1);
  }
`;

const CAT_COLORS = [
  '#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444', '#EC4899',
  '#64748B', '#14B8A6', '#6366F1', '#F97316', '#84CC16', '#06B6D4',
];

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
  gap: ${theme.spacing.sm};
`;

const CategoryDot = styled.span`
  width: 12px;
  height: 12px;
  border-radius: ${theme.radii.full};
  background: ${({ $color }) => $color};
`;

const CategoryName = styled.span`
  flex: 1;
  font-weight: ${theme.typography.weights.medium};
  color: ${theme.colors.text};
`;

const Empty = styled.p`
  text-align: center;
  color: ${theme.colors.textMuted};
  padding: ${theme.spacing.xl};
`;

export default function Categories() {
  const dispatch = useDispatch();
  const categories = useSelector(state => state.categories.categories);
  const [selectedColor, setSelectedColor] = useState(CAT_COLORS[0]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    dispatch(addCategory({ name: data.name, color: selectedColor }));
    reset({ name: '' });
  };

  const customCategories = categories.filter(c => !c.isDefault);

  return (
    <PageLayout>
      <PageHeader>
        <PageTitle>Categories</PageTitle>
      </PageHeader>

      <Grid>
        <FormCard>
          <CardHeader>
            <CardTitle>Create category</CardTitle>
          </CardHeader>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <Input
              label="Category name"
              placeholder="e.g. Groceries"
              error={errors.name?.message}
              {...register('name', { required: 'Name is required' })}
            />
            <div>
              <label style={{ fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.medium, marginBottom: theme.spacing.xs, display: 'block' }}>
                Color
              </label>
              <ColorGrid>
                {CAT_COLORS.map((color) => (
                  <ColorOption
                    key={color}
                    type="button"
                    $color={color}
                    $selected={selectedColor === color}
                    onClick={() => setSelectedColor(color)}
                    aria-label={`Select color ${color}`}
                  />
                ))}
              </ColorGrid>
            </div>
            <Button type="submit" fullWidth>
              Add category
            </Button>
          </Form>
        </FormCard>

        <Card>
          <CardHeader>
            <CardTitle>All categories</CardTitle>
          </CardHeader>
          {categories.length === 0 ? (
            <Empty>No categories yet.</Empty>
          ) : (
            <List>
              {categories.map((c) => (
                <ListItem key={c.id}>
                  <CategoryDot $color={c.color} />
                  <CategoryName>{c.name}</CategoryName>
                  {!c.isDefault && (
                    <Button
                      variant="ghost"
                      size="small"
                      onClick={() => dispatch(removeCategory(c.id))}
                      style={{ color: theme.colors.error }}
                    >
                      Remove
                    </Button>
                  )}
                </ListItem>
              ))}
            </List>
          )}
        </Card>
      </Grid>
    </PageLayout>
  );
}
