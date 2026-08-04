import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { TextareaModule } from 'primeng/textarea';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { BookSuggestionService } from '../../../services/book-suggestion.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-suggestion-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, TagModule, ButtonModule, DialogModule, TextareaModule, TooltipModule, ToastModule],
  templateUrl: './suggestion-list.html'
})
export class SuggestionList implements OnInit {
  private readonly suggestionService = inject(BookSuggestionService);
  private readonly messageService = inject(MessageService);
  private readonly optionMenuService = inject(OptionMenuService);

  listSuggestion: any[] = [];

  decisionDialogVisible = false;
  decisionComment = '';
  selectedSuggestionId: string | null = null;
  selectedStatus: 'Visto' | 'Rechazado' | null = null;

  ngOnInit(): void {
    this.optionMenuService.setOption('suggestiongetall');
    this.loadData();
  }

  loadData(): void {
    this.suggestionService.getAll().subscribe({
      next: (response: any) => this.listSuggestion = response.listBookSuggestion || []
    });
  }

  openDecisionDialog(idBooksuggestion: string, status: 'Visto' | 'Rechazado'): void {
    this.selectedSuggestionId = idBooksuggestion;
    this.selectedStatus = status;
    this.decisionComment = '';
    this.decisionDialogVisible = true;
  }

  confirmDecision(): void {
    if (!this.selectedSuggestionId || !this.selectedStatus) return;

    this.suggestionService.updateStatus(this.selectedSuggestionId, this.selectedStatus, this.decisionComment).subscribe({
      next: (response: any) => {
        if (response.type === 'success') {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: response.listMessage[0] });
          this.decisionDialogVisible = false;
          this.loadData();
        } else {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: response.listMessage[0] });
        }
      }
    });
  }
}