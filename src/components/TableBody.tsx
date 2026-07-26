import React from "react";
import { useAppSelector } from "../store/hooks";
import { TaskRow } from "./TaskRow";

interface TableBodyProps {
  visibleDays: number[];
}

export const TableBody: React.FC<TableBodyProps> = ({ visibleDays }) => {
  const { tracks, selectedMonth, selectedYear } = useAppSelector(
    (state) => state.tracker,
  );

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
        <TaskRow key={task} task={task} visibleDays={visibleDays} />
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
