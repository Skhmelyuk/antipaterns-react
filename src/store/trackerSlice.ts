import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { nanoid } from "nanoid";
import type { Track, FormData } from "../types/track";

interface TrackerState {
  tracks: Track[];
  selectedMonth: number;
  selectedYear: number;
  hideWeekends: boolean;
  isModalOpen: boolean;
  selectedCell: { day: number; task: string } | null;
  selectedTrack: Track | null;
  formData: FormData;
  loading: boolean;
}

const initialFormData: FormData = {
  name: "",
  task: "",
  hours: 0,
  date: new Date().toISOString().split("T")[0],
};

const initialState: TrackerState = {
  tracks: [],
  selectedMonth: new Date().getMonth(),
  selectedYear: new Date().getFullYear(),
  hideWeekends: false,
  isModalOpen: false,
  selectedCell: null,
  selectedTrack: null,
  formData: initialFormData,
  loading: false,
};

export const fetchTracksThunk = createAsyncThunk(
  "tracker/fetchTracks",
  async () => {
    const response = await fetch("http://localhost:3000/tracks");
    const data = await response.json();
    return data as Track[];
  },
);

export const deleteTrackThunk = createAsyncThunk(
  "tracker/deleteTrack",
  async (trackId: string, { dispatch }) => {
    if (!window.confirm("Are you sure you want to delete this track?")) {
      return;
    }
    const response = await fetch(`http://localhost:3000/tracks/${trackId}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });
    if (response.ok) {
      dispatch(fetchTracksThunk());
    }
  },
);

export const saveTrackThunk = createAsyncThunk(
  "tracker/saveTrack",
  async (_, { getState, dispatch }) => {
    const state = (getState() as { tracker: TrackerState }).tracker;
    const { formData, selectedTrack } = state;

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
      dispatch(closeModal());
      dispatch(fetchTracksThunk());
    }
  },
);

export const trackerSlice = createSlice({
  name: "tracker",
  initialState,
  reducers: {
    setSelectedMonth: (state, action: PayloadAction<number>) => {
      state.selectedMonth = action.payload;
    },
    setSelectedYear: (state, action: PayloadAction<number>) => {
      state.selectedYear = action.payload;
    },
    setHideWeekends: (state, action: PayloadAction<boolean>) => {
      state.hideWeekends = action.payload;
    },
    openModalForNew: (state) => {
      state.selectedCell = null;
      state.selectedTrack = null;
      state.formData = {
        ...initialFormData,
        date: new Date().toISOString().split("T")[0],
      };
      state.isModalOpen = true;
    },
    handleCellClick: (
      state,
      action: PayloadAction<{ day: number; task: string }>,
    ) => {
      state.selectedTrack = null;
      state.selectedCell = action.payload;
      const monthStr = String(state.selectedMonth + 1).padStart(2, "0");
      const dayStr = String(action.payload.day).padStart(2, "0");
      state.formData = {
        ...initialFormData,
        task: action.payload.task,
        date: `${state.selectedYear}-${monthStr}-${dayStr}`,
      };
      state.isModalOpen = true;
    },
    handleEditTrack: (state, action: PayloadAction<Track>) => {
      state.selectedCell = null;
      state.selectedTrack = action.payload;
      state.formData = {
        name: action.payload.name,
        task: action.payload.task,
        hours: action.payload.hours,
        date: action.payload.date,
      };
      state.isModalOpen = true;
    },
    closeModal: (state) => {
      state.isModalOpen = false;
      state.selectedTrack = null;
      state.selectedCell = null;
      state.formData = initialFormData;
    },
    setFormField: (
      state,
      action: PayloadAction<{ name: string; value: string | number }>,
    ) => {
      const { name, value } = action.payload;
      (state.formData as Record<string, string | number>)[name] = value;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTracksThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTracksThunk.fulfilled, (state, action) => {
        state.tracks = action.payload;
        state.loading = false;
      });
  },
});

export const {
  setSelectedMonth,
  setSelectedYear,
  setHideWeekends,
  openModalForNew,
  handleCellClick,
  handleEditTrack,
  closeModal,
  setFormField,
} = trackerSlice.actions;

export default trackerSlice.reducer;
