import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IssueForm } from '../../issue-form/issue-form';
import { IssueInsertBase } from '../../issue-insert-base';
import { IncidentService } from '../../../services/incident.service';

@Component({
  selector: 'app-incident-insert',
  standalone: true,
  imports: [CommonModule, IssueForm],
  templateUrl: './incident-insert.html',
  styleUrl: './incident-insert.css'
})
export class IncidentInsert extends IssueInsertBase {
  private readonly incidentService = inject(IncidentService);

  protected getOptionMenuKey(): string {
    return 'incidentinsert';
  }

  protected submitForm(formData: FormData): void {
    this.incidentService.insert(formData).subscribe({
      next: (response: any) => this.handleResponse(response)
    });
  }
}