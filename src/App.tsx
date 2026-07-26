import { useEffect, useState, useRef, useCallback, useMemo } from "react";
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

  // Мемоізація списку місяців
  const months = useMemo(
    () => [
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
    ],
    [],
  );

  const fetchTracks = useCallback(async () => {
    try {
      const response = await fetch("http://localhost:3000/tracks");
      const data = await response.json();
      setTracks(data);
    } catch (error) {
      console.error("Error fetching tracks:", error);
    }
  }, []);

  useEffect(() => {
    fetchTracks();
  }, [selectedMonth, selectedYear, fetchTracks]);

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

  const isWeekend = useCallback(
    (day: number) => {
      const date = new Date(selectedYear, selectedMonth, day);
      return date.getDay() === 0 || date.getDay() === 6;
    },
    [selectedYear, selectedMonth],
  );

  const getDaysInMonth = useCallback(() => {
    return new Date(selectedYear, selectedMonth + 1, 0).getDate();
  }, [selectedYear, selectedMonth]);

  // Бездумна мемоізація visibleDays
  const visibleDays = useMemo(() => {
    const days = Array.from({ length: getDaysInMonth() }, (_, i) => i + 1);
    return hideWeekends ? days.filter((day) => !isWeekend(day)) : days;
  }, [getDaysInMonth, hideWeekends, isWeekend]);

  const getWeekday = useCallback(
    (day: number) => {
      const date = new Date(selectedYear, selectedMonth, day);
      return date.toLocaleDateString("en-US", { weekday: "short" });
    },
    [selectedYear, selectedMonth],
  );

  const handleMonthChange = useCallback((month: number) => {
    setSelectedMonth(month);
  }, []);

  const handleYearChange = useCallback((year: number) => {
    setSelectedYear(year);
  }, []);

  const handleHideWeekendsChange = useCallback((hide: boolean) => {
    setHideWeekends(hide);
  }, []);

  const handleCellClick = useCallback((day: number, task: string) => {
    setSelectedTrack(null);
    setSelectedCell({ day, task });
    setIsModalOpen(true);
  }, []);

  const handleUpdateTrack = useCallback(
    (e: React.MouseEvent, track: Track) => {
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
    },
    [],
  );

  const handleDeleteTrack = useCallback(
    async (e: React.MouseEvent, trackId: string) => {
      e.stopPropagation();
      if (!window.confirm("Are you sure you want to delete this track?")) {
        return;
      }
      try {
        const response = await fetch(
          `http://localhost:3000/tracks/${trackId}`,
          {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
          },
        );
        if (response.ok) {
          fetchTracks();
        }
      } catch (error) {
        console.error("Error deleting track:", error);
      }
    },
    [fetchTracks],
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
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
    },
    [selectedTrack, formData, fetchTracks],
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: name === "hours" ? parseFloat(value) || 0 : value,
      }));
    },
    [],
  );

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedTrack(null);
    setSelectedCell(null);
  }, []);

  return (
    <div className={styles.container}>
      {/* ⚠️ ПРОБЛЕМА: Інлайн-функція () => setIsModalOpen(true) та інлайн-об'єкт config={{ theme: "light" }} 
          ПОВНІСТЮ ЛАМАЮТЬ React.memo(HeaderControls)! При кожному рендері App створюються нові посилання,
          і React.memo даремно витрачає процесорний час на порівняння! */}
      <HeaderControls
        selectedMonth={selectedMonth}
        onMonthChange={handleMonthChange}
        selectedYear={selectedYear}
        onYearChange={handleYearChange}
        hideWeekends={hideWeekends}
        onHideWeekendsChange={handleHideWeekendsChange}
        months={months}
        onOpenModal={() => setIsModalOpen(true)}
        config={{ theme: "light" }}
      />

      {/* ⚠️ ПРОБЛЕМА: styleConfig={{ padding: 10 }} — інлайн об'єкт ламає React.memo(TrackerTable)! */}
      <TrackerTable
        tracks={tracks}
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        visibleDays={visibleDays}
        tableContainerRef={tableContainerRef}
        currentDayRef={currentDayRef}
        getWeekday={getWeekday}
        onCellClick={handleCellClick}
        onUpdateTrack={handleUpdateTrack}
        onDeleteTrack={handleDeleteTrack}
        styleConfig={{ padding: 10 }}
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
