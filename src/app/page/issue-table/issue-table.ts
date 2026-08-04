import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-issue-table',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule, ButtonModule],
  templateUrl: './issue-table.html'
})
export class IssueTable {
  @Input() items: any[] = [];
  @Input() emptyMessage = 'No hay registros.';
  @Input() showReviewButton = false;
  @Input() idField = 'idReport';

  @Output() review = new EventEmitter<any>();

  onReview(item: any): void {
    this.review.emit(item[this.idField]);
  }
}