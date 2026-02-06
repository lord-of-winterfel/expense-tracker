import styled from 'styled-components';
import { theme } from '../theme/theme';
import { Select } from './ui/Select';

const Wrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.sm};
  align-items: center;
`;

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);

export function PeriodSelector({ year, month, onYearChange, onMonthChange }) {
  return (
    <Wrapper>
      <Select
        label="Year"
        value={year}
        onChange={(e) => onYearChange(Number(e.target.value))}
        options={years.map(y => ({ value: y, label: String(y) }))}
      />
      <Select
        label="Month"
        value={month}
        onChange={(e) => onMonthChange(Number(e.target.value))}
        options={months.map((m, i) => ({ value: i, label: m }))}
      />
    </Wrapper>
  );
}
