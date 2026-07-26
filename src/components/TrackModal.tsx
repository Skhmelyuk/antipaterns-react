import { memo } from "react";
import type { Track, FormData } from "../types/track";
import styles from "../App.module.css";

interface TrackModalProps {
  isOpen: boolean;
  selectedTrack: Track | null;
  formData: FormData;
  onInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

export const TrackModal = memo<TrackModalProps>(
  ({
    isOpen,
    selectedTrack,
    formData,
    onInputChange,
    onSubmit,
    onClose,
  }) => {
    if (!isOpen) return null;

    return (
      <div className={styles.modalOverlay} onClick={onClose}>
        <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
          <h2>{selectedTrack ? "Edit Track" : "Add Track"}</h2>
          <form onSubmit={onSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={onInputChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="task">Task:</label>
              <input
                type="text"
                id="task"
                name="task"
                value={formData.task}
                onChange={onInputChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="hours">Hours:</label>
              <input
                type="number"
                id="hours"
                name="hours"
                value={formData.hours}
                onChange={onInputChange}
                min="0"
                step="0.5"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="date">Date:</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={onInputChange}
                required
              />
            </div>

            <div className={styles.buttonGroup}>
              <button type="submit" className={styles.button}>
                {selectedTrack ? "Update" : "Add"} Track
              </button>
              <button
                type="button"
                className={styles.button}
                onClick={onClose}
                style={{ backgroundColor: "#6c757d" }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  },
);

TrackModal.displayName = "TrackModal";
