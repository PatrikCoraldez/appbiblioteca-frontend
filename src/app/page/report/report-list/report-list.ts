import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ReportService } from '../../../services/report.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-report-list',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule],
  templateUrl: './report-list.html',
  styleUrl: './report-list.css'
})
export class ReportList implements OnInit {
  private reportService = inject(ReportService);
  private optionMenuService = inject(OptionMenuService);

  listReport: any[] = [];

  ngOnInit(): void {
    this.optionMenuService.setOption('reportgetall');

    this.reportService.getAll().subscribe({
      next: (response: any) => this.listReport = response.listReport || []
    });
  }
}
