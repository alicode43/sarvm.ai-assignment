import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingSequence } from '../../models/booking.model';

@Component({
  selector: 'app-boarding-sequence',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './boarding-sequence.component.html',
  styleUrls: ['./boarding-sequence.component.css']
})
export class BoardingSequenceComponent {
  @Input() sequence = signal<BookingSequence[]>([]);

  isClosestSeat(seat: string, item: BookingSequence): boolean {
    const seatDistance = this.extractRowNumber(seat);
    return seatDistance === item.minSeatDistance;
  }

  private extractRowNumber(seatLabel: string): number {
    const match = seatLabel.match(/(\d+)/);
    return match ? parseInt(match[1], 10) : Number.MAX_SAFE_INTEGER;
  }

  downloadSequence(): void {
    const sequence = this.sequence();
    if (sequence.length === 0) return;

    const csvContent = this.generateCSVContent(sequence);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', 'boarding_sequence.csv');
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }

  private generateCSVContent(sequence: BookingSequence[]): string {
    const headers = ['Sequence,Booking_ID,Min_Row,Seats'];
    const rows = sequence.map(item => 
      `${item.sequenceNumber},${item.bookingId},${item.minSeatDistance},"${item.seats.join(', ')}"`
    );
    
    return [headers, ...rows].join('\n');
  }
}
