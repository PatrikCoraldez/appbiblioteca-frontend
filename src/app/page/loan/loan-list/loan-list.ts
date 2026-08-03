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
import { LoanService } from '../../../services/loan.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-loan-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, TagModule, ButtonModule, DialogModule, TextareaModule, TooltipModule, ToastModule],
  templateUrl: './loan-list.html',
  styleUrl: './loan-list.css'
})
export class LoanList implements OnInit {
  private readonly loanService = inject(LoanService);
  private readonly messageService = inject(MessageService);
  private readonly optionMenuService = inject(OptionMenuService);

  listLoan: any[] = [];

  // Diálogo para registrar el estado del libro al momento de la devolución
  returnDialogVisible = false;
  returnNotes = '';
  selectedLoanId: string | null = null;

  ngOnInit(): void {
    this.optionMenuService.setOption('loangetall');
    this.loadData();
  }

  loadData(): void {
    this.loanService.getAll().subscribe({
      next: (response: any) => this.listLoan = response.listLoan || []
    });
  }

  openReturnDialog(idLoan: string): void {
    this.selectedLoanId = idLoan;
    this.returnNotes = '';
    this.returnDialogVisible = true;
  }

  confirmReturn(): void {
    if (!this.selectedLoanId) return;

    this.loanService.returnBook(this.selectedLoanId, this.returnNotes).subscribe({
      next: (response: any) => {
        if (response.type === 'success') {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: response.listMessage[0] });
          this.returnDialogVisible = false;
          this.loadData();
        } else {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: response.listMessage[0] });
        }
      }
    });
  }
}
