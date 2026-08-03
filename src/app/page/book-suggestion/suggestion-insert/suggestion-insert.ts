import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { FileUploadModule } from 'primeng/fileupload';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { BookSuggestionService } from '../../../services/book-suggestion.service';
import { CategoryService } from '../../../services/category.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-suggestion-insert',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, TextareaModule, SelectModule, ButtonModule, FileUploadModule, ToastModule],
  templateUrl: './suggestion-insert.html',
  styleUrl: './suggestion-insert.css'
})
export class SuggestionInsert implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly suggestionService = inject(BookSuggestionService);
  private readonly categoryService = inject(CategoryService);
  private readonly messageService = inject(MessageService);
  private readonly optionMenuService = inject(OptionMenuService);

  form: FormGroup = this.fb.group({
    idCategory: ['', Validators.required],
    personFullName: ['', Validators.required],
    title: ['', Validators.required],
    description: ['', Validators.required]
  });

  listCategory: any[] = [];
  selectedFiles: File[] = [];

  ngOnInit(): void {
    this.optionMenuService.setOption('suggestioninsert');

    this.categoryService.getAll().subscribe({
      next: (response: any) => this.listCategory = response.listCategory || []
    });
  }

  onFileSelect(event: any): void {
    this.selectedFiles = event.files;
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    const formData = new FormData();
    Object.entries(this.form.value).forEach(([key, value]) => formData.append(key, value as string));
    this.selectedFiles.forEach(file => formData.append('files', file));

    this.suggestionService.insert(formData).subscribe({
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
