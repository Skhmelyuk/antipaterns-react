import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { fetchTracksThunk } from "./store/trackerSlice";
import { HeaderControls } from "./components/HeaderControls";
import { TrackerTable } from "./components/TrackerTable";
import { TableHeader } from "./components/TableHeader";
import { TableBody } from "./components/TableBody";
import { TrackModal } from "./components/TrackModal";
import styles from "./App.module.css";

const App = () => {
  const dispatch = useAppDispatch();
  const { selectedMonth, selectedYear, hideWeekends } = useAppSelector(
    (state) => state.tracker,
  );

  const tableContainerRef = useRef<HTMLDivElement>(null);
  const currentDayRef = useRef<HTMLTableCellElement>(null);

  useEffect(() => {
    dispatch(fetchTracksThunk());
  }, [dispatch, selectedMonth, selectedYear]);

  useEffect(() => {
    const today = new Date();
    if (
      today.getMonth() === selectedMonth &&
      today.getFullYear() === selectedYear &&
      currentDayRef.current &&
      tableContainerRef.current
    ) {
      const container = tableContainerRef.current;
      const cell = currentDayRef.current;
      const containerWidth = container.offsetWidth;
      const cellLeft = cell.offsetLeft;
      const cellWidth = cell.offsetWidth;

      container.scrollLeft = cellLeft - containerWidth / 2 + cellWidth / 2;
    }
  }, [selectedMonth, selectedYear, hideWeekends]);

  const isWeekend = (day: number) => {
    const date = new Date(selectedYear, selectedMonth, day);
    return date.getDay() === 0 || date.getDay() === 6;
  };

  const getDaysInMonth = () => {
    return new Date(selectedYear, selectedMonth + 1, 0).getDate();
  };

  const getVisibleDays = () => {
    const days = Array.from({ length: getDaysInMonth() }, (_, i) => i + 1);
    return hideWeekends ? days.filter((day) => !isWeekend(day)) : days;
  };

  const getWeekday = (day: number) => {
    const date = new Date(selectedYear, selectedMonth, day);
    return date.toLocaleDateString("en-US", { weekday: "short" });
  };

  const visibleDays = getVisibleDays();

  return (
    <div className={styles.container}>
      <HeaderControls />

      {/* SLOT PATTERN: headerSlot та children передаються в TrackerTable */}
      <TrackerTable
        tableContainerRef={tableContainerRef}
        headerSlot={
          <TableHeader
            visibleDays={visibleDays}
            currentDayRef={currentDayRef}
            getWeekday={getWeekday}
          />
        }
      >
        <TableBody visibleDays={visibleDays} />
      </TrackerTable>

      <TrackModal />
    </div>
  );
};

export default App;
