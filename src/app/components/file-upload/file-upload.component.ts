import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-file-upload',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="file-upload-container">
      <h3>Upload Bus Booking Data</h3>
      <div class="upload-area" [class.dragover]="isDragOver()">
        <input 
          type="file" 
          #fileInput 
          accept=".csv,.txt" 
          (change)="onFileSelected($event)"
          style="display: none;">
        
        <div 
          class="drop-zone"
          (click)="fileInput.click()"
          (dragover)="onDragOver($event)"
          (dragleave)="onDragLeave($event)"
          (drop)="onDrop($event)">
          
          <div class="upload-content">
            <div class="upload-icon">📁</div>
            <p class="upload-text">
              {{ selectedFileName() || 'Click to select file or drag & drop' }}
            </p>
            <p class="upload-hint">Supports CSV files with Booking_ID and Seats columns</p>
          </div>
        </div>
      </div>

      @if (errorMessage()) {
        <div class="error-message">
          <span class="error-icon">⚠️</span>
          {{ errorMessage() }}
        </div>
      }

      @if (fileContent()) {
        <div class="file-preview">
          <h4>File Content Preview:</h4>
          <pre class="preview-content">{{ getPreviewContent() }}</pre>
          <button class="process-btn" (click)="processFile()">
            Generate Boarding Sequence
          </button>
        </div>
      }
    </div>
  `,
  styles: [`
    .file-upload-container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
    }

    .upload-area {
      border: 2px dashed #ccc;
      border-radius: 8px;
      padding: 20px;
      text-align: center;
      transition: all 0.3s ease;
    }

    .upload-area.dragover {
      border-color: #007bff;
      background-color: #f8f9fa;
    }

    .drop-zone {
      cursor: pointer;
      padding: 40px 20px;
      background: #fafafa;
      border-radius: 6px;
      transition: background-color 0.3s ease;
    }

    .drop-zone:hover {
      background-color: #f0f0f0;
    }

    .upload-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }

    .upload-icon {
      font-size: 48px;
      margin-bottom: 10px;
    }

    .upload-text {
      font-size: 16px;
      font-weight: 500;
      color: #333;
      margin: 0;
    }

    .upload-hint {
      font-size: 12px;
      color: #666;
      margin: 0;
    }

    .error-message {
      display: flex;
      align-items: center;
      gap: 8px;
      background-color: #f8d7da;
      color: #721c24;
      padding: 12px;
      border-radius: 4px;
      margin-top: 15px;
    }

    .error-icon {
      font-size: 16px;
    }

    .file-preview {
      margin-top: 20px;
      padding: 20px;
      background-color: #f8f9fa;
      border-radius: 8px;
    }

    .file-preview h4 {
      margin-top: 0;
      color: #333;
    }

    .preview-content {
      background-color: white;
      border: 1px solid #ddd;
      border-radius: 4px;
      padding: 15px;
      max-height: 200px;
      overflow-y: auto;
      font-family: 'Courier New', monospace;
      font-size: 12px;
      line-height: 1.4;
      white-space: pre-wrap;
    }

    .process-btn {
      background-color: #007bff;
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      margin-top: 15px;
      transition: background-color 0.3s ease;
    }

    .process-btn:hover {
      background-color: #0056b3;
    }

    .process-btn:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
    }
  `]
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
