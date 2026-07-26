import { memo, useMemo } from "react";
import styles from "../App.module.css";

interface HeaderControlsProps {
  selectedMonth: number;
  onMonthChange: (month: number) => void;
  selectedYear: number;
  onYearChange: (year: number) => void;
  hideWeekends: boolean;
  onHideWeekendsChange: (hide: boolean) => void;
  months: string[];
  onOpenModal: () => void;
  // Поле для демонстрації зламаної мемоізації через новий інлайн-об'єкт!
  config?: { theme?: string };
}

export const HeaderControls = memo<HeaderControlsProps>(
  ({
    selectedMonth,
    onMonthChange,
    selectedYear,
    onYearChange,
    hideWeekends,
    onHideWeekendsChange,
    months,
    onOpenModal,
  }) => {
    // Мемоізація варіантів років
    const yearOptions = useMemo(() => {
      return Array.from({ length: 5 }, (_, i) => selectedYear - 2 + i);
    }, [selectedYear]);

    return (
      <div className={styles.header}>
        <button className={styles.button} onClick={onOpenModal}>
          Add Track
        </button>
        <select
          className={styles.select}
          value={selectedMonth}
          onChange={(e) => onMonthChange(parseInt(e.target.value))}
        >
          {months.map((month, index) => (
            <option key={month} value={index}>
              {month}
            </option>
          ))}
        </select>
        <select
          className={styles.select}
          value={selectedYear}
          onChange={(e) => onYearChange(parseInt(e.target.value))}
        >
          {yearOptions.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
        <div className={styles.checkboxContainer}>
          <input
            type="checkbox"
            id="hideWeekends"
            className={styles.checkbox}
            checked={hideWeekends}
            onChange={(e) => onHideWeekendsChange(e.target.checked)}
          />
          <label htmlFor="hideWeekends" className={styles.checkboxLabel}>
            Hide Weekends
          </label>
        </div>
      </div>
    );
  },
);

HeaderControls.displayName = "HeaderControls";
