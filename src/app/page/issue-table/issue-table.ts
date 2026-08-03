import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-issue-table',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule],
  templateUrl: './issue-table.html'
})
export class IssueTable {
  @Input() items: any[] = [];
  @Input() emptyMessage = 'No hay registros.';
}