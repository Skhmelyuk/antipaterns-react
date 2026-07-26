import { useCalendar } from "./hooks/useCalendar";
import { useTracks } from "./hooks/useTracks";
import { useTrackForm } from "./hooks/useTrackForm";
import { HeaderControls } from "./components/HeaderControls";
import { TrackerTable } from "./components/TrackerTable";
import { TrackModal } from "./components/TrackModal";
import styles from "./App.module.css";

const App = () => {
  const calendar = useCalendar();
  const { tracks, deleteTrack, saveTrack } = useTracks(
    calendar.selectedMonth,
    calendar.selectedYear,
  );
  const form = useTrackForm(calendar.selectedMonth, calendar.selectedYear);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await saveTrack(form.formData, form.selectedTrack?.id);
    if (success) {
      form.closeModal();
    }
  };

  const handleDelete = async (e: React.MouseEvent, trackId: string) => {
    e.stopPropagation();
    await deleteTrack(trackId);
  };

  return (
    <div className={styles.container}>
      <HeaderControls
        selectedMonth={calendar.selectedMonth}
        onMonthChange={calendar.setSelectedMonth}
        selectedYear={calendar.selectedYear}
        onYearChange={calendar.setSelectedYear}
        hideWeekends={calendar.hideWeekends}
        onHideWeekendsChange={calendar.setHideWeekends}
        months={calendar.months}
        onOpenModal={form.openModalForNew}
      />

      <TrackerTable
        tracks={tracks}
        selectedMonth={calendar.selectedMonth}
        selectedYear={calendar.selectedYear}
        visibleDays={calendar.getVisibleDays()}
        tableContainerRef={calendar.tableContainerRef}
        currentDayRef={calendar.currentDayRef}
        getWeekday={calendar.getWeekday}
        onCellClick={form.handleCellClick}
        onUpdateTrack={form.handleUpdateTrack}
        onDeleteTrack={handleDelete}
      />

      <TrackModal
        isOpen={form.isModalOpen}
        selectedTrack={form.selectedTrack}
        formData={form.formData}
        onInputChange={form.handleInputChange}
        onSubmit={handleSubmit}
        onClose={form.closeModal}
      />
    </div>
  );
};

export default App;
