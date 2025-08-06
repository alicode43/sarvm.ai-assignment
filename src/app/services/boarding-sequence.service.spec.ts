import { TestBed } from '@angular/core/testing';
import { BoardingSequenceService } from './boarding-sequence.service';

describe('BoardingSequenceService', () => {
  let service: BoardingSequenceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BoardingSequenceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
    
  it('should process complete file and generate correct boarding sequence', () => {
    const fileContent = `Booking_ID,Seats
BK003,"A5"
BK001,"A1,B1"
BK002,"C15"`;

    const result = service.processFileAndGenerateSequence(fileContent);

    expect(result.length).toBe(3);
    expect(result[0].bookingId).toBe('BK001'); // Closest to front
    expect(result[1].bookingId).toBe('BK003');
    expect(result[2].bookingId).toBe('BK002'); // Furthest from front
  });
});
