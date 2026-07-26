import React from "react";
import type { Track } from "../types/track";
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
}

export const TrackerTable: React.FC<TrackerTableProps> = ({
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

  const getDayTracks = (day: number, task: string) => {
    return tracks.filter((track) => {
      const trackDate = new Date(track.date);
      return (
        trackDate.getDate() === day &&
        trackDate.getMonth() === selectedMonth &&
        trackDate.getFullYear() === selectedYear &&
        track.task === task
      );
    });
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

  const getTaskTotal = (task: string) => {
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
    <div className={styles.tableContainer} ref={tableContainerRef}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Task</th>
            {visibleDays.map((day) => {
              const isCurrentDay =
                new Date().getDate() === day &&
                new Date().getMonth() === selectedMonth &&
                new Date().getFullYear() === selectedYear;
              return (
                <th
                  key={day}
                  ref={isCurrentDay ? currentDayRef : null}
                  className={isCurrentDay ? styles.currentDay : undefined}
                >
                  <div className={styles.dayHeader}>
                    <span>{day}</span>
                    <span className={styles.weekday}>{getWeekday(day)}</span>
                  </div>
                </th>
              );
            })}
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {getUniqueTasks().map((task) => (
            <tr key={task}>
              <td>{task}</td>
              {visibleDays.map((day) => (
                <td
                  key={`${day}-${task}`}
                  className={styles.cell}
                  onClick={() => onCellClick(day, task)}
                >
                  {(() => {
                    const dayTracks = getDayTracks(day, task);
                    if (dayTracks.length === 0) {
                      return <div className={styles.emptyCell}>-</div>;
                    }
                    return (
                      <div className={styles.trackList}>
                        {dayTracks.map((track) => (
                          <div key={track.id} className={styles.track}>
                            <div className={styles.trackContent}>
                              <span className={styles.trackName}>
                                {track.name}
                              </span>
                              <span className={styles.trackHours}>
                                {track.hours}h
                              </span>
                            </div>
                            <div className={styles.trackActions}>
                              <button
                                className={styles.actionButton}
                                onClick={(e) => onUpdateTrack(e, track)}
                                title="Edit"
                              >
                                ✎
                              </button>
                              <button
                                className={`${styles.actionButton} ${styles.deleteButton}`}
                                onClick={(e) => onDeleteTrack(e, track.id)}
                                title="Delete"
                              >
                                ×
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </td>
              ))}
              <td>{getTaskTotal(task)}</td>
            </tr>
          ))}
          <tr>
            <td>Total</td>
            {visibleDays.map((day) => (
              <td key={`total-${day}`}>{getDayTotal(day)}</td>
            ))}
            <td>{getMonthTotal()}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
