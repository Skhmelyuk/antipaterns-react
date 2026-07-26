import { memo } from "react";
import type { Track } from "../types/track";
import { TableHeader } from "./TableHeader";
import { TableBody } from "./TableBody";
import styles from "../App.module.css";

interface TrackerTableProps {
  tracks: Track[];
  selectedMonth: number;
  selectedYear: number;
  visibleDays: number[];
  tableContainerRef: React.RefObject<HTMLDivElement | null>;
  currentDayRef: React.RefObject<HTMLTableCellElement | null>;
  getWeekday: (day: number) => string;
  onCellClick: (day: number, task: string) => void;
  onUpdateTrack: (e: React.MouseEvent, track: Track) => void;
  onDeleteTrack: (e: React.MouseEvent, trackId: string) => void;
  // Необов'язковий інлайн-об'єкт, який ПОВНІСТЮ ЛАМАЄ мемоізацію даного компонента!
  styleConfig?: { padding?: number };
}

export const TrackerTable = memo<TrackerTableProps>(
  ({
    tracks,
    selectedMonth,
    selectedYear,
    visibleDays,
    tableContainerRef,
    currentDayRef,
    getWeekday,
    onCellClick,
    onUpdateTrack,
    onDeleteTrack,
  }) => {
    return (
      <div className={styles.tableContainer} ref={tableContainerRef}>
        <table className={styles.table}>
          <TableHeader
            visibleDays={visibleDays}
            selectedMonth={selectedMonth}
            selectedYear={selectedYear}
            currentDayRef={currentDayRef}
            getWeekday={getWeekday}
          />
          <TableBody
            tracks={tracks}
            visibleDays={visibleDays}
            selectedMonth={selectedMonth}
            selectedYear={selectedYear}
            onCellClick={onCellClick}
            onUpdateTrack={onUpdateTrack}
            onDeleteTrack={onDeleteTrack}
          />
        </table>
      </div>
    );
  },
);

TrackerTable.displayName = "TrackerTable";
