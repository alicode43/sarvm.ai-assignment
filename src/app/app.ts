import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileUploadComponent } from './components/file-upload/file-upload.component';
import { BoardingSequenceComponent } from './components/boarding-sequence/boarding-sequence.component';
import { BoardingSequenceService } from './services/boarding-sequence.service';
import { BookingSequence } from './models/booking.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FileUploadComponent, BoardingSequenceComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Bus Boarding Sequence Generator');
  protected readonly boardingSequence = signal<BookingSequence[]>([]);
  protected readonly isProcessing = signal<boolean>(false);
  protected readonly errorMessage = signal<string>('');

  constructor(private boardingSequenceService: BoardingSequenceService) {}

  onFileProcessed(fileContent: string): void {
    this.isProcessing.set(true);
    this.errorMessage.set('');

    try {
      const sequence = this.boardingSequenceService.processFileAndGenerateSequence(fileContent);
      this.boardingSequence.set(sequence);
    } catch (error) {
      console.error('Error processing file:', error);
      this.errorMessage.set('Failed to process the file. Please check the file format and try again.');
      this.boardingSequence.set([]);
    } finally {
      this.isProcessing.set(false);
    }
  }
}
