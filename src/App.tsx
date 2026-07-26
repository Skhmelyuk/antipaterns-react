import { useEffect, useState, useRef } from "react";
import { nanoid } from "nanoid";
import type { Track, FormData } from "./types/track";
import { HeaderControls } from "./components/HeaderControls";
import { TrackerTable } from "./components/TrackerTable";
import { TrackModal } from "./components/TrackModal";
import styles from "./App.module.css";

const App = () => {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [hideWeekends, setHideWeekends] = useState(false);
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

  const tableContainerRef = useRef<HTMLDivElement>(null);
  const currentDayRef = useRef<HTMLTableCellElement>(null);

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  useEffect(() => {
    fetchTracks();
  }, [selectedMonth, selectedYear]);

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

  useEffect(() => {
    const today = new Date();
    if (
      today.getMonth() === selectedMonth &&
      today.getFullYear() === selectedYear &&
      currentDayRef.current &&
      tableContainerRef.current
    ) {
      const container = tableContainerRef.current;
      const cell = currentDayRef.current;
      const containerWidth = container.offsetWidth;
      const cellLeft = cell.offsetLeft;
      const cellWidth = cell.offsetWidth;

      container.scrollLeft = cellLeft - containerWidth / 2 + cellWidth / 2;
    }
  }, [selectedMonth, selectedYear, hideWeekends]);

  const fetchTracks = async () => {
    try {
      const response = await fetch("http://localhost:3000/tracks");
      const data = await response.json();
      setTracks(data);
    } catch (error) {
      console.error("Error fetching tracks:", error);
    }
  };

  const isWeekend = (day: number) => {
    const date = new Date(selectedYear, selectedMonth, day);
    return date.getDay() === 0 || date.getDay() === 6;
  };

  const getDaysInMonth = () => {
    return new Date(selectedYear, selectedMonth + 1, 0).getDate();
  };

  const getVisibleDays = () => {
    const days = Array.from({ length: getDaysInMonth() }, (_, i) => i + 1);
    return hideWeekends ? days.filter((day) => !isWeekend(day)) : days;
  };

  const getWeekday = (day: number) => {
    const date = new Date(selectedYear, selectedMonth, day);
    return date.toLocaleDateString("en-US", { weekday: "short" });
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

  const handleDeleteTrack = async (e: React.MouseEvent, trackId: string) => {
    e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this track?")) {
      return;
    }
    try {
      const response = await fetch(`http://localhost:3000/tracks/${trackId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      if (response.ok) {
        fetchTracks();
      }
    } catch (error) {
      console.error("Error deleting track:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const method = selectedTrack ? "PUT" : "POST";
      const url = selectedTrack
        ? `http://localhost:3000/tracks/${selectedTrack.id}`
        : "http://localhost:3000/tracks";

      const body = {
        ...formData,
        id: selectedTrack?.id || nanoid(),
      };

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        fetchTracks();
        setIsModalOpen(false);
        setSelectedTrack(null);
      }
    } catch (error) {
      console.error("Error saving track:", error);
    }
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

  const handleOpenModal = () => {
    setSelectedTrack(null);
    setSelectedCell(null);
    setFormData({
      name: "",
      task: "",
      hours: 0,
      date: new Date().toISOString().split("T")[0],
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTrack(null);
    setSelectedCell(null);
  };

  return (
    <div className={styles.container}>
      <HeaderControls
        selectedMonth={selectedMonth}
        onMonthChange={setSelectedMonth}
        selectedYear={selectedYear}
        onYearChange={setSelectedYear}
        hideWeekends={hideWeekends}
        onHideWeekendsChange={setHideWeekends}
        months={months}
        onOpenModal={handleOpenModal}
      />

      {/* Props Drilling: passing 10 props through TrackerTable -> TableBody -> TaskRow -> TableCell -> TrackItem */}
      <TrackerTable
        tracks={tracks}
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        visibleDays={getVisibleDays()}
        tableContainerRef={tableContainerRef}
        currentDayRef={currentDayRef}
        getWeekday={getWeekday}
        onCellClick={handleCellClick}
        onUpdateTrack={handleUpdateTrack}
        onDeleteTrack={handleDeleteTrack}
      />

      <TrackModal
        isOpen={isModalOpen}
        selectedTrack={selectedTrack}
        formData={formData}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default App;
