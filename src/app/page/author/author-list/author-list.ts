import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { AuthorService } from '../../../services/author.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-author-list',
  standalone: true,
  imports: [CommonModule, TableModule],
  templateUrl: './author-list.html',
  styleUrl: './author-list.css'
})
export class AuthorList implements OnInit {
  private authorService = inject(AuthorService);
  private optionMenuService = inject(OptionMenuService);

  listAuthor: any[] = [];

  ngOnInit(): void {
    this.optionMenuService.setOption('authorgetall');

    this.authorService.getAll().subscribe({
      next: (response: any) => this.listAuthor = response.listAuthor || []
    });
  }
}
