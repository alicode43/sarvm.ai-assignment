import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingSequence } from '../../models/booking.model';

@Component({
  selector: 'app-boarding-sequence',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="boarding-sequence-container">
      <div class="header-section">
        <h3>🚌 Bus Boarding Sequence</h3>
        @if (sequence().length > 0) {
          <div class="summary">
            <span class="total-bookings">Total Bookings: {{ sequence().length }}</span>
            <button class="download-btn" (click)="downloadSequence()">
              📥 Download Sequence
            </button>
          </div>
        }
      </div>

      @if (sequence().length === 0) {
        <div class="empty-state">
          <div class="empty-icon">📋</div>
          <h4>No boarding sequence generated yet</h4>
          <p>Upload a booking file to generate the boarding sequence</p>
        </div>
      } @else {
        <div class="table-container">
          <table class="sequence-table">
            <thead>
              <tr>
                <th class="seq-col">Sequence</th>
                <th class="booking-col">Booking ID</th>
                <th class="distance-col">Min Row</th>
                <th class="seats-col">Seats</th>
              </tr>
            </thead>
            <tbody>
              @for (item of sequence(); track item.sequenceNumber) {
                <tr class="sequence-row" [class.priority-high]="item.minSeatDistance <= 5">
                  <td class="seq-cell">
                    <span class="sequence-badge">{{ item.sequenceNumber }}</span>
                  </td>
                  <td class="booking-cell">
                    <strong>{{ item.bookingId }}</strong>
                  </td>
                  <td class="distance-cell">
                    <span class="distance-badge" [class.close]="item.minSeatDistance <= 5">
                      Row {{ item.minSeatDistance }}
                    </span>
                  </td>
                  <td class="seats-cell">
                    <div class="seats-container">
                      @for (seat of item.seats; track seat) {
                        <span class="seat-badge" [class.closest]="isClosestSeat(seat, item)">
                          {{ seat }}
                        </span>
                      }
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <div class="legend">
          <h4>Legend:</h4>
          <div class="legend-items">
            <div class="legend-item">
              <span class="seat-badge closest">A1</span>
              <span>Closest seat to front</span>
            </div>
            <div class="legend-item">
              <span class="distance-badge close">Row 5</span>
              <span>Priority boarding (Row 1-5)</span>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .boarding-sequence-container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 20px;
    }

    .header-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding-bottom: 15px;
      border-bottom: 2px solid #e9ecef;
    }

    .header-section h3 {
      margin: 0;
      color: #333;
      font-size: 24px;
    }

    .summary {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .total-bookings {
      background-color: #e3f2fd;
      color: #1976d2;
      padding: 8px 12px;
      border-radius: 20px;
      font-weight: 500;
      font-size: 14px;
    }

    .download-btn {
      background-color: #28a745;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      transition: background-color 0.3s ease;
    }

    .download-btn:hover {
      background-color: #218838;
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
      color: #6c757d;
    }

    .empty-icon {
      font-size: 64px;
      margin-bottom: 20px;
    }

    .empty-state h4 {
      margin: 0 0 10px 0;
      font-size: 18px;
    }

    .empty-state p {
      margin: 0;
      font-size: 14px;
    }

    .table-container {
      overflow-x: auto;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .sequence-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 14px;
    }

    .sequence-table th {
      background-color: #f8f9fa;
      color: #495057;
      font-weight: 600;
      padding: 15px 12px;
      text-align: left;
      border-bottom: 2px solid #dee2e6;
    }

    .seq-col { width: 10%; }
    .booking-col { width: 20%; }
    .distance-col { width: 15%; }
    .seats-col { width: 55%; }

    .sequence-row {
      border-bottom: 1px solid #dee2e6;
      transition: background-color 0.2s ease;
    }

    .sequence-row:hover {
      background-color: #f8f9fa;
    }

    .sequence-row.priority-high {
      background-color: #fff3cd;
    }

    .sequence-row.priority-high:hover {
      background-color: #ffeaa7;
    }

    .sequence-table td {
      padding: 12px;
      vertical-align: middle;
    }

    .sequence-badge {
      background-color: #007bff;
      color: white;
      padding: 6px 10px;
      border-radius: 50%;
      font-weight: bold;
      font-size: 12px;
      min-width: 24px;
      display: inline-block;
      text-align: center;
    }

    .booking-cell strong {
      color: #333;
      font-size: 15px;
    }

    .distance-badge {
      background-color: #6c757d;
      color: white;
      padding: 4px 8px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
    }

    .distance-badge.close {
      background-color: #fd7e14;
    }

    .seats-container {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .seat-badge {
      background-color: #e9ecef;
      color: #495057;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 500;
      border: 1px solid #ced4da;
    }

    .seat-badge.closest {
      background-color: #d4edda;
      color: #155724;
      border-color: #c3e6cb;
      font-weight: 600;
    }

    .legend {
      margin-top: 20px;
      padding: 15px;
      background-color: #f8f9fa;
      border-radius: 6px;
      border-left: 4px solid #007bff;
    }

    .legend h4 {
      margin: 0 0 10px 0;
      font-size: 14px;
      color: #495057;
    }

    .legend-items {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: #6c757d;
    }

    @media (max-width: 768px) {
      .header-section {
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
      }

      .summary {
        width: 100%;
        justify-content: space-between;
      }

      .sequence-table {
        font-size: 12px;
      }

      .sequence-table th,
      .sequence-table td {
        padding: 8px 6px;
      }

      .seats-container {
        gap: 4px;
      }

      .legend-items {
        flex-direction: column;
        gap: 10px;
      }
    }
  `]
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
