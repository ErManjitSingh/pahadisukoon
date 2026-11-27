import { useEffect, useState } from "react";
import { fetchRoomInventory } from "../utils/bookingApi";

function defaultDates() {
  const checkIn = new Date();
  checkIn.setDate(checkIn.getDate() + 1);
  const checkOut = new Date();
  checkOut.setDate(checkOut.getDate() + 2);
  return {
    checkIn: checkIn.toISOString().split("T")[0],
    checkOut: checkOut.toISOString().split("T")[0],
  };
}

/**
 * Live room availability + prices from Bookingjini.
 * Refetches when dates/guests change and polls every `pollMs`.
 */
export default function useRoomInventory({
  checkIn,
  checkOut,
  adults = 2,
  children = 0,
  rooms = 1,
  pollMs = 60_000,
  enabled = true,
} = {}) {
  const defaults = defaultDates();
  const from = checkIn || defaults.checkIn;
  const to = checkOut || defaults.checkOut;

  const [roomsData, setRoomsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatedAt, setUpdatedAt] = useState(null);

  useEffect(() => {
    if (!enabled || !from || !to) return undefined;

    const controller = new AbortController();
    let cancelled = false;

    async function load({ silent = false } = {}) {
      if (!silent) setLoading(true);
      setError(null);
      try {
        const data = await fetchRoomInventory({
          checkIn: from,
          checkOut: to,
          adults,
          children,
          rooms,
          signal: controller.signal,
        });
        if (cancelled) return;
        setRoomsData(data);
        setUpdatedAt(new Date());
      } catch (err) {
        if (cancelled || err?.name === "AbortError") return;
        setError(err.message || "Failed to load availability");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load({ silent: false });
    const timer =
      pollMs > 0 ? setInterval(() => load({ silent: true }), pollMs) : null;

    return () => {
      cancelled = true;
      controller.abort();
      if (timer) clearInterval(timer);
    };
  }, [from, to, adults, children, rooms, pollMs, enabled]);

  return {
    rooms: roomsData,
    loading,
    error,
    updatedAt,
    checkIn: from,
    checkOut: to,
  };
}
