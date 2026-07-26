import React from "react";
import type { Track } from "../types/track";
import { useAppDispatch } from "../store/hooks";
import { handleEditTrack, deleteTrackThunk } from "../store/trackerSlice";
import styles from "../App.module.css";

interface TrackItemProps {
  track: Track;
}

export const TrackItem: React.FC<TrackItemProps> = ({ track }) => {
  const dispatch = useAppDispatch();

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(handleEditTrack(track));
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(deleteTrackThunk(track.id));
  };

  return (
    <div className={styles.track}>
      <div className={styles.trackContent}>
        <span className={styles.trackName}>{track.name}</span>
        <span className={styles.trackHours}>{track.hours}h</span>
      </div>
      <div className={styles.trackActions}>
        <button className={styles.actionButton} onClick={handleEdit} title="Edit">
          ✎
        </button>
        <button
          className={`${styles.actionButton} ${styles.deleteButton}`}
          onClick={handleDelete}
          title="Delete"
        >
          ×
        </button>
      </div>
    </div>
  );
};
