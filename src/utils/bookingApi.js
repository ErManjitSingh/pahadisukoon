/** Bookingjini / Pripgo live inventory API */
export const BOOKING = {
  domain: "pahadisukoon.pripgo.com",
  baseUrl: "https://be-alpha.bookingjini.com",
  hotelId: 8875,
  apiKey: "3dcb1d8a94af3365e81d86b90d13a32f",
  bookingUrl: "https://pahadisukoon.pripgo.com/",
  currency: "INR",
  imageBase:
    "https://s3.ap-south-1.amazonaws.com/images.bookingjini.com/bookingEngine/",
};

/** YYYY-MM-DD → DD-MM-YYYY */
export function toBookingDate(isoDate) {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-");
  return `${d}-${m}-${y}`;
}

export function formatInr(amount) {
  const n = Number(amount);
  if (!Number.isFinite(n) || n <= 0) return null;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function buildBookingUrl({ checkIn, checkOut } = {}) {
  const url = new URL(BOOKING.bookingUrl);
  if (checkIn) url.searchParams.set("checkin", checkIn);
  if (checkOut) url.searchParams.set("checkout", checkOut);
  return url.toString();
}

/**
 * Live room inventory + rates from pahadisukoon.pripgo.com (Bookingjini).
 */
export async function fetchRoomInventory({
  checkIn,
  checkOut,
  adults = 2,
  children = 0,
  infants = 0,
  rooms = 1,
  signal,
} = {}) {
  const payload = {
    date_from: toBookingDate(checkIn),
    date_to: toBookingDate(checkOut),
    hotel_id: BOOKING.hotelId,
    api_key: BOOKING.apiKey,
    currency: BOOKING.currency,
    adult: Number(adults) || 2,
    child: Number(children) || 0,
    infant: Number(infants) || 0,
    rooms: Number(rooms) || 1,
    device_type: "desktop",
    member_only: 0,
  };

  const res = await fetch(`${BOOKING.baseUrl}/get-inventory-rate-new`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal,
  });

  if (!res.ok) {
    throw new Error(`Inventory request failed (${res.status})`);
  }

  const json = await res.json();
  if (json?.status !== 1 || !Array.isArray(json.data)) {
    throw new Error(json?.message || "Unable to fetch room availability");
  }

  return json.data.map(normalizeRoom);
}

function normalizeRoom(room) {
  const plans = (room.rate_plans || [])
    .filter((plan) => Number(plan.bar_price) > 0 && !plan.is_rate_blocked)
    .map((plan) => ({
      id: plan.rate_plan_id,
      name: String(plan.plan_name || "").trim(),
      type: plan.plan_type,
      price: Number(plan.price_after_discount || plan.bar_price) || 0,
      bookable: Boolean(plan.is_bookable),
    }))
    .sort((a, b) => a.price - b.price);

  const priceFrom = Number(room.min_room_price) || plans[0]?.price || 0;
  const available = Number(room.min_inv) || 0;
  const soldOut = Boolean(room.is_sold_out) || available <= 0 || priceFrom <= 0;

  return {
    roomTypeId: room.room_type_id,
    title: room.room_type,
    available,
    priceFrom,
    soldOut,
    bookable: Boolean(room.is_bookable) && !soldOut,
    highDemand: Boolean(room.high_demand),
    highDemandMessage: room.high_demand_message || "",
    guests: Number(room.max_occupancy) || Number(room.base_adult) || 2,
    beds: room.bed_type || "",
    view: room.room_view_type || "",
    plans,
    image: room.image ? `${BOOKING.imageBase}${room.image}` : null,
  };
}
