import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { MultiSelectModule } from 'primeng/multiselect';
import { ButtonModule } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { BookService } from '../../../services/book.service';
import { CategoryService } from '../../../services/category.service';
import { AuthorService } from '../../../services/author.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-book-insert',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, InputNumberModule, TextareaModule, SelectModule, MultiSelectModule, ButtonModule, ToastModule],
  templateUrl: './book-insert.html',
  styleUrl: './book-insert.css'
})
export class BookInsert implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly bookService = inject(BookService);
  private readonly categoryService = inject(CategoryService);
  private readonly authorService = inject(AuthorService);
  private readonly messageService = inject(MessageService);
  private readonly optionMenuService = inject(OptionMenuService);

  form: FormGroup = this.fb.group({
    idCategory: ['', Validators.required],
    idAuthorList: [[], Validators.required],
    title: ['', Validators.required],
    description: [''],
    totalCopies: [1, [Validators.required, Validators.min(1)]]
  });

  listCategory: any[] = [];
  listAuthor: any[] = [];

  ngOnInit(): void {
    this.optionMenuService.setOption('bookinsert');

    this.categoryService.getAll().subscribe({
      next: (response: any) => this.listCategory = response.listCategory || []
    });

    this.loadAuthors();
  }

  loadAuthors(): void {
    this.authorService.getAll().subscribe({
      next: (response: any) => this.listAuthor = (response.listAuthor || []).map((a: any) => ({
        ...a,
        fullName: `${a.firstName} ${a.surName}`
      }))
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.bookService.insert(this.form.value).subscribe({
      next: (response: any) => {
        if (response.type === 'success') {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: response.listMessage[0] });
          this.form.reset({ totalCopies: 1, idAuthorList: [] });
        } else {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: response.listMessage[0] });
        }
      }
    });
  }
}
