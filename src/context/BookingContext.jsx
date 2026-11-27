import { createContext, useContext, useMemo, useState } from "react";
import useRoomInventory from "../hooks/useRoomInventory";

const BookingContext = createContext(null);

function getDefaultDates() {
  const checkIn = new Date();
  checkIn.setDate(checkIn.getDate() + 1);
  const checkOut = new Date();
  checkOut.setDate(checkOut.getDate() + 2);
  return {
    checkIn: checkIn.toISOString().split("T")[0],
    checkOut: checkOut.toISOString().split("T")[0],
  };
}

export function BookingProvider({ children }) {
  const defaults = getDefaultDates();
  const [checkIn, setCheckIn] = useState(defaults.checkIn);
  const [checkOut, setCheckOut] = useState(defaults.checkOut);
  const [guests, setGuests] = useState(2);

  const inventory = useRoomInventory({
    checkIn,
    checkOut,
    adults: guests,
    rooms: 1,
    pollMs: 60_000,
  });

  const byTitle = useMemo(() => {
    const map = new Map();
    for (const room of inventory.rooms) {
      map.set(room.title.toLowerCase(), room);
    }
    return map;
  }, [inventory.rooms]);

  const byRoomTypeId = useMemo(() => {
    const map = new Map();
    for (const room of inventory.rooms) {
      map.set(room.roomTypeId, room);
    }
    return map;
  }, [inventory.rooms]);

  const value = {
    checkIn,
    setCheckIn,
    checkOut,
    setCheckOut,
    guests,
    setGuests,
    ...inventory,
    getLiveRoom: (cottage) => {
      if (cottage?.roomTypeId && byRoomTypeId.has(cottage.roomTypeId)) {
        return byRoomTypeId.get(cottage.roomTypeId);
      }
      if (cottage?.title) {
        return byTitle.get(cottage.title.toLowerCase()) || null;
      }
      return null;
    },
  };

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within BookingProvider");
  }
  return ctx;
}
