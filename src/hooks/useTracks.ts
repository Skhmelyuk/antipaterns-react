import { useState, useEffect, useCallback } from "react";
import { nanoid } from "nanoid";
import type { Track, FormData } from "../types/track";

export const useTracks = (selectedMonth: number, selectedYear: number) => {
  const [tracks, setTracks] = useState<Track[]>([]);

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

  const deleteTrack = async (trackId: string) => {
    if (!window.confirm("Are you sure you want to delete this track?")) {
      return false;
    }
    try {
      const response = await fetch(`http://localhost:3000/tracks/${trackId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.ok) {
        await fetchTracks();
        return true;
      }
    } catch (error) {
      console.error("Error deleting track:", error);
    }
    return false;
  };

  const saveTrack = async (formData: FormData, selectedTrackId?: string) => {
    try {
      const method = selectedTrackId ? "PUT" : "POST";
      const url = selectedTrackId
        ? `http://localhost:3000/tracks/${selectedTrackId}`
        : "http://localhost:3000/tracks";

      const body = {
        ...formData,
        id: selectedTrackId || nanoid(),
      };

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        await fetchTracks();
        return true;
      }
    } catch (error) {
      console.error("Error saving track:", error);
    }
    return false;
  };

  return {
    tracks,
    fetchTracks,
    deleteTrack,
    saveTrack,
  };
};
