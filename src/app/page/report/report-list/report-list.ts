import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { IssueTable } from '../../issue-table/issue-table';
import { ReportService } from '../../../services/report.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-report-list',
  standalone: true,
  imports: [CommonModule, FormsModule, IssueTable, DialogModule, TextareaModule, ButtonModule, ToastModule],
  templateUrl: './report-list.html'
})
export class ReportList implements OnInit {
  private readonly reportService = inject(ReportService);
  private readonly messageService = inject(MessageService);
  private readonly optionMenuService = inject(OptionMenuService);

  listReport: any[] = [];

  reviewDialogVisible = false;
  reviewComment = '';
  selectedReportId: string | null = null;

  ngOnInit(): void {
    this.optionMenuService.setOption('reportgetall');
    this.loadData();
  }

  loadData(): void {
    this.reportService.getAll().subscribe({
      next: (response: any) => this.listReport = response.listReport || []
    });
  }

  openReviewDialog(idReport: string): void {
    this.selectedReportId = idReport;
    this.reviewComment = '';
    this.reviewDialogVisible = true;
  }

  confirmReview(): void {
    if (!this.selectedReportId) return;

    this.reportService.review(this.selectedReportId, this.reviewComment).subscribe({
      next: (response: any) => {
        if (response.type === 'success') {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: response.listMessage[0] });
          this.reviewDialogVisible = false;
          this.loadData();
        } else {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: response.listMessage[0] });
        }
      }
    });
  }
}