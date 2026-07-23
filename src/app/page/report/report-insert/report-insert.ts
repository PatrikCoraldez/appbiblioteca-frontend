import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { ButtonModule } from 'primeng/button';
import { FileUploadModule } from 'primeng/fileupload';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ReportService } from '../../../services/report.service';
import { CategoryService } from '../../../services/category.service';
import { BookService } from '../../../services/book.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-report-insert',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, TextareaModule, SelectModule, DatePickerModule, ButtonModule, FileUploadModule, ToastModule],
  templateUrl: './report-insert.html',
  styleUrl: './report-insert.css'
})
export class ReportInsert implements OnInit {
  private fb = inject(FormBuilder);
  private reportService = inject(ReportService);
  private categoryService = inject(CategoryService);
  private bookService = inject(BookService);
  private messageService = inject(MessageService);
  private optionMenuService = inject(OptionMenuService);

  form: FormGroup = this.fb.group({
    idCategory: ['', Validators.required],
    idBook: [''],
    reporterFullName: ['', Validators.required],
    personFullName: [''],
    description: ['', Validators.required],
    issueDate: ['', Validators.required]
  });

  listCategory: any[] = [];
  listBook: any[] = [];
  selectedFiles: File[] = [];

  ngOnInit(): void {
    this.optionMenuService.setOption('reportinsert');

    this.categoryService.getAll().subscribe({
      next: (response: any) => this.listCategory = response.listCategory || []
    });

    this.bookService.getAll().subscribe({
      next: (response: any) => this.listBook = response.listBook || []
    });
  }

  onFileSelect(event: any): void {
    this.selectedFiles = event.files;
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    const formData = new FormData();
    const value = this.form.value;

    Object.entries(value).forEach(([key, val]) => {
      if (key === 'issueDate' && val) {
        const date = new Date(val as string);
        formData.append(key, date.toISOString().substring(0, 10));
      } else if (val !== null && val !== undefined) {
        formData.append(key, val as string);
      }
    });

    this.selectedFiles.forEach(file => formData.append('files', file));

    this.reportService.insert(formData).subscribe({
      next: (response: any) => {
        if (response.type === 'success') {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: response.listMessage[0] });
          this.form.reset();
          this.selectedFiles = [];
        } else {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: response.listMessage[0] });
        }
      }
    });
  }
}
