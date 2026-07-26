import React from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  setSelectedMonth,
  setSelectedYear,
  setHideWeekends,
  openModalForNew,
} from "../store/trackerSlice";
import styles from "../App.module.css";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const HeaderControls: React.FC = () => {
  const dispatch = useAppDispatch();
  const { selectedMonth, selectedYear, hideWeekends } = useAppSelector(
    (state) => state.tracker,
  );

  return (
    <div className={styles.header}>
      <button
        className={styles.button}
        onClick={() => dispatch(openModalForNew())}
      >
        Add Track
      </button>
      <select
        className={styles.select}
        value={selectedMonth}
        onChange={(e) => dispatch(setSelectedMonth(parseInt(e.target.value)))}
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
        onChange={(e) => dispatch(setSelectedYear(parseInt(e.target.value)))}
      >
        {Array.from({ length: 5 }, (_, i) => selectedYear - 2 + i).map(
          (year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ),
        )}
      </select>
      <div className={styles.checkboxContainer}>
        <input
          type="checkbox"
          id="hideWeekends"
          className={styles.checkbox}
          checked={hideWeekends}
          onChange={(e) => dispatch(setHideWeekends(e.target.checked))}
        />
        <label htmlFor="hideWeekends" className={styles.checkboxLabel}>
          Hide Weekends
        </label>
      </div>
    </div>
  );
};
