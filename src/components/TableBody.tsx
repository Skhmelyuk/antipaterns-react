import { memo, useMemo } from "react";
import type { Track } from "../types/track";
import { TaskRow } from "./TaskRow";

interface TableBodyProps {
  tracks: Track[];
  visibleDays: number[];
  selectedMonth: number;
  selectedYear: number;
  onCellClick: (day: number, task: string) => void;
  onUpdateTrack: (e: React.MouseEvent, track: Track) => void;
  onDeleteTrack: (e: React.MouseEvent, trackId: string) => void;
}

export const TableBody = memo<TableBodyProps>(
  ({
    tracks,
    visibleDays,
    selectedMonth,
    selectedYear,
    onCellClick,
    onUpdateTrack,
    onDeleteTrack,
  }) => {
    // Мемоізація унікальних задач
    const uniqueTasks = useMemo(() => {
      const monthTracks = tracks.filter((track) => {
        const trackDate = new Date(track.date);
        return (
          trackDate.getMonth() === selectedMonth &&
          trackDate.getFullYear() === selectedYear
        );
      });
      return [...new Set(monthTracks.map((track) => track.task))];
    }, [tracks, selectedMonth, selectedYear]);

    // Мемоізація денних сум
    const dayTotals = useMemo(() => {
      return visibleDays.map((day) => {
        return tracks
          .filter((track) => {
            const trackDate = new Date(track.date);
            return (
              trackDate.getDate() === day &&
              trackDate.getMonth() === selectedMonth &&
              trackDate.getFullYear() === selectedYear
            );
          })
          .reduce((sum, track) => sum + track.hours, 0);
      });
    }, [visibleDays, tracks, selectedMonth, selectedYear]);

    // Мемоізація місячного підсумку
    const monthTotal = useMemo(() => {
      return tracks
        .filter((track) => {
          const trackDate = new Date(track.date);
          return (
            trackDate.getMonth() === selectedMonth &&
            trackDate.getFullYear() === selectedYear
          );
        })
        .reduce((sum, track) => sum + track.hours, 0);
    }, [tracks, selectedMonth, selectedYear]);

    return (
      <tbody>
        {uniqueTasks.map((task) => (
          <TaskRow
            key={task}
            task={task}
            visibleDays={visibleDays}
            tracks={tracks}
            selectedMonth={selectedMonth}
            selectedYear={selectedYear}
            onCellClick={onCellClick}
            onUpdateTrack={onUpdateTrack}
            onDeleteTrack={onDeleteTrack}
          />
        ))}
        <tr>
          <td>Total</td>
          {visibleDays.map((day, idx) => (
            <td key={`total-${day}`}>{dayTotals[idx]}</td>
          ))}
          <td>{monthTotal}</td>
        </tr>
      </tbody>
    );
  },
);

TableBody.displayName = "TableBody";
