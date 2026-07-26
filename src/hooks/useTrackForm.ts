import { useState, useEffect } from "react";
import type { Track, FormData } from "../types/track";

export const useTrackForm = (selectedMonth: number, selectedYear: number) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCell, setSelectedCell] = useState<{
    day: number;
    task: string;
  } | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    task: "",
    hours: 0,
    date: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    if (selectedCell) {
      setFormData((prev) => ({
        ...prev,
        task: selectedCell.task,
        date: `${selectedYear}-${String(selectedMonth + 1).padStart(2, "0")}-${String(selectedCell.day).padStart(2, "0")}`,
      }));
    } else if (!selectedTrack) {
      setFormData({
        name: "",
        task: "",
        hours: 0,
        date: new Date().toISOString().split("T")[0],
      });
    }
  }, [selectedCell, selectedMonth, selectedYear, selectedTrack]);

  const openModalForNew = () => {
    setSelectedCell(null);
    setSelectedTrack(null);
    setFormData({
      name: "",
      task: "",
      hours: 0,
      date: new Date().toISOString().split("T")[0],
    });
    setIsModalOpen(true);
  };

  const handleCellClick = (day: number, task: string) => {
    setSelectedTrack(null);
    setSelectedCell({ day, task });
    setIsModalOpen(true);
  };

  const handleUpdateTrack = (e: React.MouseEvent, track: Track) => {
    e.stopPropagation();
    setSelectedCell(null);
    setSelectedTrack(track);
    setFormData({
      name: track.name,
      task: track.task,
      hours: track.hours,
      date: track.date,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedTrack(null);
    setSelectedCell(null);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "hours" ? parseFloat(value) || 0 : value,
    }));
  };

  return {
    isModalOpen,
    selectedTrack,
    formData,
    openModalForNew,
    handleCellClick,
    handleUpdateTrack,
    closeModal,
    handleInputChange,
  };
};
