export interface Booking {
  bookingId: string;
  seats: string[];
  minSeatDistance?: number; // Calculated field for sorting
}

export interface BookingSequence {
  sequenceNumber: number;
  bookingId: string;
  minSeatDistance: number;
  seats: string[];
}

export interface ParsedBookingData {
  bookingId: string;
  seats: string;
}
