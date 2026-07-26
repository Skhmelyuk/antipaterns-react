import { memo, useMemo } from "react";
import type { Track } from "../types/track";
import { TableCell } from "./TableCell";

interface TaskRowProps {
  task: string;
  visibleDays: number[];
  tracks: Track[];
  selectedMonth: number;
  selectedYear: number;
  onCellClick: (day: number, task: string) => void;
  onUpdateTrack: (e: React.MouseEvent, track: Track) => void;
  onDeleteTrack: (e: React.MouseEvent, trackId: string) => void;
}

export const TaskRow = memo<TaskRowProps>(
  ({
    task,
    visibleDays,
    tracks,
    selectedMonth,
    selectedYear,
    onCellClick,
    onUpdateTrack,
    onDeleteTrack,
  }) => {
    // Мемоізація підсумкових годин по даній тасці
    const taskTotal = useMemo(() => {
      return tracks
        .filter((track) => {
          const trackDate = new Date(track.date);
          return (
            trackDate.getMonth() === selectedMonth &&
            trackDate.getFullYear() === selectedYear &&
            track.task === task
          );
        })
        .reduce((sum, track) => sum + track.hours, 0);
    }, [tracks, selectedMonth, selectedYear, task]);

    return (
      <tr>
        <td>{task}</td>
        {visibleDays.map((day) => (
          <TableCell
            key={`${day}-${task}`}
            day={day}
            task={task}
            tracks={tracks}
            selectedMonth={selectedMonth}
            selectedYear={selectedYear}
            onCellClick={onCellClick}
            onUpdateTrack={onUpdateTrack}
            onDeleteTrack={onDeleteTrack}
          />
        ))}
        <td>{taskTotal}</td>
      </tr>
    );
  },
);

TaskRow.displayName = "TaskRow";
