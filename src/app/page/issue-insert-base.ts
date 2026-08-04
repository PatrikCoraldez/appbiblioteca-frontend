import { Directive, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { CategoryService } from '../services/category.service';
import { BookService } from '../services/book.service';
import { OptionMenuService } from '../observable/option-menu/option-menu.service';

@Directive()
export abstract class IssueInsertBase implements OnInit {
  protected readonly fb = inject(FormBuilder);
  protected readonly categoryService = inject(CategoryService);
  protected readonly bookService = inject(BookService);
  protected readonly messageService = inject(MessageService);
  protected readonly optionMenuService = inject(OptionMenuService);

  maxDate = new Date();

  form: FormGroup = this.fb.group({
    idCategory: ['', Validators.required],
    idBook: [''],
    reporterFullName: ['', Validators.required],
    personFullName: [''],
    description: ['', Validators.required],
    issueDate: ['', [Validators.required, this.maxDateValidator]]
  });

  listCategory: any[] = [];
  listBook: any[] = [];
  selectedFiles: File[] = [];

  protected abstract getOptionMenuKey(): string;
  protected abstract submitForm(formData: FormData): void;

  ngOnInit(): void {
    this.optionMenuService.setOption(this.getOptionMenuKey());

    this.categoryService.getAll().subscribe({
      next: (response: any) => this.listCategory = response.listCategory || []
    });

    this.bookService.getAll().subscribe({
      next: (response: any) => this.listBook = response.listBook || []
    });
  }

  private maxDateValidator(control: any) {
    if (!control.value) return null;
    const selected = new Date(control.value);
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    return selected > today ? { maxDateExceeded: true } : null;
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

    this.submitForm(formData);
  }

  protected handleResponse(response: any): void {
    if (response.type === 'success') {
      this.messageService.add({ severity: 'success', summary: 'Éxito', detail: response.listMessage[0] });
      this.form.reset();
      this.selectedFiles = [];
    } else {
      this.messageService.add({ severity: 'error', summary: 'Error', detail: response.listMessage[0] });
    }
  }
}