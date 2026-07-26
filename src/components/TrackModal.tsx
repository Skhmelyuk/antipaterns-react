import React from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  closeModal,
  setFormField,
  saveTrackThunk,
} from "../store/trackerSlice";
import styles from "../App.module.css";

export const TrackModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isModalOpen, selectedTrack, formData } = useAppSelector(
    (state) => state.tracker,
  );

  if (!isModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(saveTrackThunk());
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    dispatch(
      setFormField({
        name,
        value: name === "hours" ? parseFloat(value) || 0 : value,
      }),
    );
  };

  return (
    <div className={styles.modalOverlay} onClick={() => dispatch(closeModal())}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2>{selectedTrack ? "Edit Track" : "Add Track"}</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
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
              onChange={handleInputChange}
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
              onChange={handleInputChange}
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
              onChange={handleInputChange}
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
              onClick={() => dispatch(closeModal())}
              style={{ backgroundColor: "#6c757d" }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
