import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-file-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.css']
})
export class FileUploadComponent {
  @Output() fileProcessed = new EventEmitter<string>();

  protected selectedFileName = signal<string>('');
  protected fileContent = signal<string>('');
  protected errorMessage = signal<string>('');
  protected isDragOver = signal<boolean>(false);

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.handleFile(input.files[0]);
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver.set(true);
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver.set(false);
    
    if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
      this.handleFile(event.dataTransfer.files[0]);
    }
  }

  private handleFile(file: File): void {
    this.errorMessage.set('');
    
    // Validate file type
    if (!this.isValidFileType(file)) {
      this.errorMessage.set('Please select a CSV or text file.');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      this.errorMessage.set('File size should be less than 5MB.');
      return;
    }

    this.selectedFileName.set(file.name);
    this.readFileContent(file);
  }

  private isValidFileType(file: File): boolean {
    const validTypes = ['.csv', '.txt'];
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    return validTypes.includes(fileExtension) || file.type === 'text/csv' || file.type === 'text/plain';
  }

  private readFileContent(file: File): void {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const content = e.target?.result as string;
      this.fileContent.set(content);
      this.validateFileContent(content);
    };

    reader.onerror = () => {
      this.errorMessage.set('Error reading file. Please try again.');
    };

    reader.readAsText(file);
  }

  private validateFileContent(content: string): void {
    if (!content.trim()) {
      this.errorMessage.set('File appears to be empty.');
      return;
    }

    const lines = content.trim().split('\n');
    if (lines.length < 1) {
      this.errorMessage.set('File should contain at least one data row.');
      return;
    }

    // Basic validation for CSV format
    const hasValidFormat = lines.some(line => line.includes(','));
    if (!hasValidFormat) {
      this.errorMessage.set('File should be in CSV format with comma-separated values.');
      return;
    }
  }

  protected getPreviewContent(): string {
    const content = this.fileContent();
    const lines = content.split('\n');
    const previewLines = lines.slice(0, 10); // Show first 10 lines
    
    let preview = previewLines.join('\n');
    if (lines.length > 10) {
      preview += `\n... and ${lines.length - 10} more lines`;
    }
    
    return preview;
  }

  processFile(): void {
    if (this.fileContent()) {
      this.fileProcessed.emit(this.fileContent());
    }
  }
}
