import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { ButtonModule } from 'primeng/button';
import { FileUploadModule } from 'primeng/fileupload';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-issue-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, TextareaModule, SelectModule, DatePickerModule, ButtonModule, FileUploadModule, ToastModule],
  templateUrl: './issue-form.html',
  styleUrl: './issue-form.css'
})
export class IssueForm {
  @Input() form!: FormGroup;
  @Input() listCategory: any[] = [];
  @Input() listBook: any[] = [];
  @Input() dateLabel = 'Fecha';
  @Input() descriptionPlaceholder = 'Describe el problema';
  @Input() submitLabel = 'Enviar';
  @Input() maxDate: Date | null = null;

  @Output() fileSelect = new EventEmitter<any>();
  @Output() formSubmit = new EventEmitter<void>();

  onFileSelect(event: any): void {
    this.fileSelect.emit(event);
  }

  onSubmit(): void {
    this.formSubmit.emit();
  }
}