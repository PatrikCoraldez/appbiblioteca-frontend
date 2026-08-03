import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IssueTable } from '../../issue-table/issue-table';
import { IncidentService } from '../../../services/incident.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-incident-list',
  standalone: true,
  imports: [CommonModule, IssueTable],
  templateUrl: './incident-list.html'
})
export class IncidentList implements OnInit {
  private readonly incidentService = inject(IncidentService);
  private readonly optionMenuService = inject(OptionMenuService);

  listIncident: any[] = [];

  ngOnInit(): void {
    this.optionMenuService.setOption('incidentgetall');

    this.incidentService.getAll().subscribe({
      next: (response: any) => this.listIncident = response.listIncident || []
    });
  }
}