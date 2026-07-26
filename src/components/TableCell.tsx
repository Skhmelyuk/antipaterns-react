import React from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { handleCellClick } from "../store/trackerSlice";
import { TrackItem } from "./TrackItem";
import styles from "../App.module.css";

interface TableCellProps {
  day: number;
  task: string;
}

export const TableCell: React.FC<TableCellProps> = ({ day, task }) => {
  const dispatch = useAppDispatch();
  const { tracks, selectedMonth, selectedYear } = useAppSelector(
    (state) => state.tracker,
  );

  const dayTracks = tracks.filter((track) => {
    const trackDate = new Date(track.date);
    return (
      trackDate.getDate() === day &&
      trackDate.getMonth() === selectedMonth &&
      trackDate.getFullYear() === selectedYear &&
      track.task === task
    );
  });

  return (
    <td
      className={styles.cell}
      onClick={() => dispatch(handleCellClick({ day, task }))}
    >
      {dayTracks.length === 0 ? (
        <div className={styles.emptyCell}>-</div>
      ) : (
        <div className={styles.trackList}>
          {dayTracks.map((track) => (
            <TrackItem key={track.id} track={track} />
          ))}
        </div>
      )}
    </td>
  );
};
