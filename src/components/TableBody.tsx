import React from "react";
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

export const TableBody: React.FC<TableBodyProps> = ({
  tracks,
  visibleDays,
  selectedMonth,
  selectedYear,
  onCellClick,
  onUpdateTrack,
  onDeleteTrack,
}) => {
  const getUniqueTasks = () => {
    const monthTracks = tracks.filter((track) => {
      const trackDate = new Date(track.date);
      return (
        trackDate.getMonth() === selectedMonth &&
        trackDate.getFullYear() === selectedYear
      );
    });
    return [...new Set(monthTracks.map((track) => track.task))];
  };

  const getDayTotal = (day: number) => {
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
  };

  const getMonthTotal = () => {
    return tracks
      .filter((track) => {
        const trackDate = new Date(track.date);
        return (
          trackDate.getMonth() === selectedMonth &&
          trackDate.getFullYear() === selectedYear
        );
      })
      .reduce((sum, track) => sum + track.hours, 0);
  };

  return (
    <tbody>
      {getUniqueTasks().map((task) => (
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
        {visibleDays.map((day) => (
          <td key={`total-${day}`}>{getDayTotal(day)}</td>
        ))}
        <td>{getMonthTotal()}</td>
      </tr>
    </tbody>
  );
};
