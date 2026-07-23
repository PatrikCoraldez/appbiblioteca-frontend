import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { IncidentService } from '../../../services/incident.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-incident-list',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule],
  templateUrl: './incident-list.html',
  styleUrl: './incident-list.css'
})
export class IncidentList implements OnInit {
  private incidentService = inject(IncidentService);
  private optionMenuService = inject(OptionMenuService);

  listIncident: any[] = [];

  ngOnInit(): void {
    this.optionMenuService.setOption('incidentgetall');

    this.incidentService.getAll().subscribe({
      next: (response: any) => this.listIncident = response.listIncident || []
    });
  }
}
