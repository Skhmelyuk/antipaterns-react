export interface Track {
  id: string;
  name: string;
  task: string;
  hours: number;
  date: string;
}

export interface FormData {
  name: string;
  task: string;
  hours: number;
  date: string;
}

export interface TrackerProps {
  tracks: Track[];
  selectedMonth: number;
  selectedYear: number;
  hideWeekends: boolean;
  visibleDays: number[];
  tableContainerRef: React.RefObject<HTMLDivElement | null>;
  currentDayRef: React.RefObject<HTMLTableCellElement | null>;
  getWeekday: (day: number) => string;
  onCellClick: (day: number, task: string) => void;
  onUpdateTrack: (e: React.MouseEvent, track: Track) => void;
  onDeleteTrack: (e: React.MouseEvent, trackId: string) => void;
}
