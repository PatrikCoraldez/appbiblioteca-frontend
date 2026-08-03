import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { LoanService } from '../../../services/loan.service';
import { BookService } from '../../../services/book.service';
import { MemberService } from '../../../services/member.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-loan-insert',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, InputTextModule, AutoCompleteModule, TextareaModule, ButtonModule, ToastModule],
  templateUrl: './loan-insert.html',
  styleUrl: './loan-insert.css'
})
export class LoanInsert implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly loanService = inject(LoanService);
  private readonly bookService = inject(BookService);
  private readonly memberService = inject(MemberService);
  private readonly messageService = inject(MessageService);
  private readonly optionMenuService = inject(OptionMenuService);

  dniForm: FormGroup = this.fb.group({
    dni: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]]
  });

  memberForm: FormGroup = this.fb.group({
    firstName: ['', Validators.required],
    surName: ['', Validators.required],
    email: [''],
    phone: ['']
  });

  loanForm: FormGroup = this.fb.group({
    idBook: ['', Validators.required],
    observations: ['']
  });

  // Búsqueda de libro por nombre contra el servidor (no carga los +1000 libros al navegador)
  filteredBooks: any[] = [];
  searchingBooks = false;
  private readonly bookQuery$ = new Subject<string>();

  // Libro elegido en el buscador
  selectedBook: any = null;

  // Estado de la búsqueda de lector por DNI
  searching = false;
  searched = false;
  memberFound = false;
  memberData: any = null;

  ngOnInit(): void {
    this.optionMenuService.setOption('loaninsert');

    this.bookQuery$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(query => this.bookService.search(query))
    ).subscribe({
      next: (response: any) => {
        this.searchingBooks = false;
        this.filteredBooks = response.listBook || [];
      },
      error: () => this.searchingBooks = false
    });
  }

  filterBooks(event: any): void {
    this.searchingBooks = true;
    this.bookQuery$.next((event.query || '').trim());
  }

  onBookSelect(event: any): void {
    this.loanForm.patchValue({ idBook: event.value.idBook });
  }

  onSearchDni(): void {
    if (this.dniForm.invalid) {
      this.dniForm.markAllAsTouched();
      return;
    }

    this.searching = true;
    const dni = this.dniForm.value.dni;

    this.memberService.search(dni).subscribe({
      next: (response: any) => {
        this.searching = false;
        this.searched = true;

        if (response.type === 'success') {
          this.memberFound = true;
          this.memberData = response;
        } else {
          this.memberFound = false;
          this.memberData = null;
          this.memberForm.reset();
        }
      },
      error: () => {
        this.searching = false;
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo consultar el DNI. Intenta nuevamente.' });
      }
    });
  }

  onChangeDni(): void {
    this.searched = false;
    this.memberFound = false;
    this.memberData = null;
    this.selectedBook = null;
    this.loanForm.reset();
    this.memberForm.reset();
  }

  get canSubmitLoan(): boolean {
    if (!this.searched || this.loanForm.invalid) return false;
    return this.memberFound || this.memberForm.valid;
  }

  onSubmit(): void {
    if (!this.canSubmitLoan) return;

    const payload: any = {
      idBook: this.loanForm.value.idBook,
      observations: this.loanForm.value.observations || null,
      dni: this.dniForm.value.dni
    };

    if (!this.memberFound) {
      Object.assign(payload, this.memberForm.value);
    }

    this.loanService.insert(payload).subscribe({
      next: (response: any) => {
        if (response.type === 'success') {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: response.listMessage[0] });
          this.resetAll();
        } else {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: response.listMessage[0] });
        }
      }
    });
  }

  private resetAll(): void {
    this.dniForm.reset();
    this.memberForm.reset();
    this.loanForm.reset();
    this.selectedBook = null;
    this.searched = false;
    this.memberFound = false;
    this.memberData = null;
  }
}
