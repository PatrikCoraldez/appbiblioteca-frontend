import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { BookService } from '../../../services/book.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css'
})
export class BookList implements OnInit {
  private bookService = inject(BookService);
  private optionMenuService = inject(OptionMenuService);

  listBook: any[] = [];

  ngOnInit(): void {
    this.optionMenuService.setOption('bookgetall');

    this.bookService.getAll().subscribe({
      next: (response: any) => {
        this.listBook = response.listBook || [];
      }
    });
  }
}
