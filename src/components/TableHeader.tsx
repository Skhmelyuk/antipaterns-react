import { memo } from "react";
import styles from "../App.module.css";

interface TableHeaderProps {
  visibleDays: number[];
  selectedMonth: number;
  selectedYear: number;
  currentDayRef: React.RefObject<HTMLTableCellElement | null>;
  getWeekday: (day: number) => string;
}

export const TableHeader = memo<TableHeaderProps>(
  ({
    visibleDays,
    selectedMonth,
    selectedYear,
    currentDayRef,
    getWeekday,
  }) => {
    return (
      <thead>
        <tr>
          <th>Task</th>
          {visibleDays.map((day) => {
            const isCurrentDay =
              new Date().getDate() === day &&
              new Date().getMonth() === selectedMonth &&
              new Date().getFullYear() === selectedYear;
            return (
              <th
                key={day}
                ref={isCurrentDay ? currentDayRef : null}
                className={isCurrentDay ? styles.currentDay : undefined}
              >
                <div className={styles.dayHeader}>
                  <span>{day}</span>
                  <span className={styles.weekday}>{getWeekday(day)}</span>
                </div>
              </th>
            );
          })}
          <th>Total</th>
        </tr>
      </thead>
    );
  },
);

TableHeader.displayName = "TableHeader";
