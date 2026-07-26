import { memo } from "react";
import type { Track } from "../types/track";
import styles from "../App.module.css";

interface TrackItemProps {
  track: Track;
  onUpdateTrack: (e: React.MouseEvent, track: Track) => void;
  onDeleteTrack: (e: React.MouseEvent, trackId: string) => void;
}

export const TrackItem = memo<TrackItemProps>(
  ({ track, onUpdateTrack, onDeleteTrack }) => {
    return (
      <div className={styles.track}>
        <div className={styles.trackContent}>
          <span className={styles.trackName}>{track.name}</span>
          <span className={styles.trackHours}>{track.hours}h</span>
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
    );
  },
);

TrackItem.displayName = "TrackItem";
