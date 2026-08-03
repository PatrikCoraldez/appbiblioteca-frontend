import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IssueForm } from '../../issue-form/issue-form';
import { IssueInsertBase } from '../../issue-insert-base';
import { ReportService } from '../../../services/report.service';

@Component({
  selector: 'app-report-insert',
  standalone: true,
  imports: [CommonModule, IssueForm],
  templateUrl: './report-insert.html',
  styleUrl: './report-insert.css'
})
export class ReportInsert extends IssueInsertBase {
  private readonly reportService = inject(ReportService);

  protected getOptionMenuKey(): string {
    return 'reportinsert';
  }

  protected submitForm(formData: FormData): void {
    this.reportService.insert(formData).subscribe({
      next: (response: any) => this.handleResponse(response)
    });
  }
}