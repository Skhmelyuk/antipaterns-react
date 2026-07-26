import React from "react";
import { useAppSelector } from "../store/hooks";
import styles from "../App.module.css";

interface TableHeaderProps {
  visibleDays: number[];
  currentDayRef: React.RefObject<HTMLTableCellElement | null>;
  getWeekday: (day: number) => string;
}

export const TableHeader: React.FC<TableHeaderProps> = ({
  visibleDays,
  currentDayRef,
  getWeekday,
}) => {
  const { selectedMonth, selectedYear } = useAppSelector(
    (state) => state.tracker,
  );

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
};
