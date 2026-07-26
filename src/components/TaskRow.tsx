import React from "react";
import { useAppSelector } from "../store/hooks";
import { TableCell } from "./TableCell";

interface TaskRowProps {
  task: string;
  visibleDays: number[];
}

export const TaskRow: React.FC<TaskRowProps> = ({ task, visibleDays }) => {
  const { tracks, selectedMonth, selectedYear } = useAppSelector(
    (state) => state.tracker,
  );

  const getTaskTotal = (taskName: string) => {
    return tracks
      .filter((track) => {
        const trackDate = new Date(track.date);
        return (
          trackDate.getMonth() === selectedMonth &&
          trackDate.getFullYear() === selectedYear &&
          track.task === taskName
        );
      })
      .reduce((sum, track) => sum + track.hours, 0);
  };

  return (
    <tr>
      <td>{task}</td>
      {visibleDays.map((day) => (
        <TableCell key={`${day}-${task}`} day={day} task={task} />
      ))}
      <td>{getTaskTotal(task)}</td>
    </tr>
  );
};
