import { memo, useMemo } from "react";
import type { Track } from "../types/track";
import { TrackItem } from "./TrackItem";
import styles from "../App.module.css";

interface TableCellProps {
  day: number;
  task: string;
  tracks: Track[];
  selectedMonth: number;
  selectedYear: number;
  onCellClick: (day: number, task: string) => void;
  onUpdateTrack: (e: React.MouseEvent, track: Track) => void;
  onDeleteTrack: (e: React.MouseEvent, trackId: string) => void;
}

export const TableCell = memo<TableCellProps>(
  ({
    day,
    task,
    tracks,
    selectedMonth,
    selectedYear,
    onCellClick,
    onUpdateTrack,
    onDeleteTrack,
  }) => {
    // Мемоізація вибірки треків для конкретного дня та завдання
    const dayTracks = useMemo(() => {
      return tracks.filter((track) => {
        const trackDate = new Date(track.date);
        return (
          trackDate.getDate() === day &&
          trackDate.getMonth() === selectedMonth &&
          trackDate.getFullYear() === selectedYear &&
          track.task === task
        );
      });
    }, [tracks, day, selectedMonth, selectedYear, task]);

    return (
      <td className={styles.cell} onClick={() => onCellClick(day, task)}>
        {dayTracks.length === 0 ? (
          <div className={styles.emptyCell}>-</div>
        ) : (
          <div className={styles.trackList}>
            {dayTracks.map((track) => (
              <TrackItem
                key={track.id}
                track={track}
                onUpdateTrack={onUpdateTrack}
                onDeleteTrack={onDeleteTrack}
              />
            ))}
          </div>
        )}
      </td>
    );
  },
);

TableCell.displayName = "TableCell";
