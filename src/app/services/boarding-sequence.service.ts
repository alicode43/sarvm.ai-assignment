import { Injectable } from '@angular/core';
import { Booking, BookingSequence, ParsedBookingData } from '../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class BoardingSequenceService {

  /**
   * Parse CSV content into booking data
   * Expected format: Booking_ID,Seats
   * Example: BK001,"A1,B1,A2"
   */
  parseCSVContent(csvContent: string): ParsedBookingData[] {
    const lines = csvContent.trim().split('\n');
    const bookings: ParsedBookingData[] = [];

    // Skip header row if it exists
    const startIndex = lines[0].toLowerCase().includes('booking') ? 1 : 0;

    for (let i = startIndex; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      // Parse CSV line (handle quoted fields)
      const matches = line.match(/^([^,]+),(.+)$/);
      if (matches) {
        const bookingId = matches[1].trim().replace(/['"]/g, '');
        const seats = matches[2].trim().replace(/['"]/g, '');
        
        bookings.push({
          bookingId,
          seats
        });
      }
    }

    return bookings;
  }

  /**
   * Convert parsed data to Booking objects with seat arrays
   */
  processBookings(parsedData: ParsedBookingData[]): Booking[] {
    return parsedData.map(data => ({
      bookingId: data.bookingId,
      seats: this.parseSeats(data.seats)
    }));
  }

  /**
   * Parse seat string into array of individual seats
   * Handles formats like "A1,B1,A2" or "A1, B1, A2"
   */
  private parseSeats(seatString: string): string[] {
    return seatString
      .split(',')
      .map(seat => seat.trim())
      .filter(seat => seat.length > 0);
  }

  /**
   * Calculate the distance of a seat from the front entry
   * Extract row number from seat label (e.g., A1 -> 1, B15 -> 15)
   */
  calculateSeatDistance(seatLabel: string): number {
    // Extract numeric part from seat label
    const match = seatLabel.match(/(\d+)/);
    return match ? parseInt(match[1], 10) : Number.MAX_SAFE_INTEGER;
  }

  /**
   * Calculate minimum seat distance for a booking
   */
  calculateMinSeatDistance(seats: string[]): number {
    if (seats.length === 0) return Number.MAX_SAFE_INTEGER;
    
    const distances = seats.map(seat => this.calculateSeatDistance(seat));
    return Math.min(...distances);
  }

  /**
   * Sort bookings by boarding priority
   * Primary: closest seat to front (smaller row number)
   * Secondary: Booking_ID ascending
   */
  sortBookingsByPriority(bookings: Booking[]): Booking[] {
    // Calculate min seat distance for each booking
    const bookingsWithDistance = bookings.map(booking => ({
      ...booking,
      minSeatDistance: this.calculateMinSeatDistance(booking.seats)
    }));

    // Sort by min seat distance, then by booking ID
    return bookingsWithDistance.sort((a, b) => {
      // Primary sort: by minimum seat distance (ascending)
      if (a.minSeatDistance !== b.minSeatDistance) {
        return a.minSeatDistance - b.minSeatDistance;
      }
      
      // Secondary sort: by booking ID (ascending)
      return a.bookingId.localeCompare(b.bookingId);
    });
  }

  /**
   * Generate boarding sequence with sequence numbers
   */
  generateBoardingSequence(bookings: Booking[]): BookingSequence[] {
    const sortedBookings = this.sortBookingsByPriority(bookings);
    
    return sortedBookings.map((booking, index) => ({
      sequenceNumber: index + 1,
      bookingId: booking.bookingId,
      minSeatDistance: booking.minSeatDistance || 0,
      seats: booking.seats
    }));
  }

  /**
   * Process file content and return boarding sequence
   */
  processFileAndGenerateSequence(fileContent: string): BookingSequence[] {
    try {
      const parsedData = this.parseCSVContent(fileContent);
      const bookings = this.processBookings(parsedData);
      return this.generateBoardingSequence(bookings);
    } catch (error) {
      console.error('Error processing file:', error);
      throw new Error('Failed to process file content');
    }
  }
}
