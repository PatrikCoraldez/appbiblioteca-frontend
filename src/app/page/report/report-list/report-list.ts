import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IssueTable } from '../../issue-table/issue-table';
import { ReportService } from '../../../services/report.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-report-list',
  standalone: true,
  imports: [CommonModule, IssueTable],
  templateUrl: './report-list.html'
})
export class ReportList implements OnInit {
  private readonly reportService = inject(ReportService);
  private readonly optionMenuService = inject(OptionMenuService);

  listReport: any[] = [];

  ngOnInit(): void {
    this.optionMenuService.setOption('reportgetall');

    this.reportService.getAll().subscribe({
      next: (response: any) => this.listReport = response.listReport || []
    });
  }
}