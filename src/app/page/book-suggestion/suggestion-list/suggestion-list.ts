import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { BookSuggestionService } from '../../../services/book-suggestion.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-suggestion-list',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule],
  templateUrl: './suggestion-list.html'
})
export class SuggestionList implements OnInit {
  private readonly suggestionService = inject(BookSuggestionService);
  private readonly optionMenuService = inject(OptionMenuService);

  listSuggestion: any[] = [];

  ngOnInit(): void {
    this.optionMenuService.setOption('suggestiongetall');

    this.suggestionService.getAll().subscribe({
      next: (response: any) => this.listSuggestion = response.listBookSuggestion || []
    });
  }
}
