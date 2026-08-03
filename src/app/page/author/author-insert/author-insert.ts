import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { AuthorService } from '../../../services/author.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-author-insert',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, ButtonModule, ToastModule],
  templateUrl: './author-insert.html',
  styleUrl: './author-insert.css'
})
export class AuthorInsert implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authorService = inject(AuthorService);
  private readonly messageService = inject(MessageService);
  private readonly optionMenuService = inject(OptionMenuService);

  form: FormGroup = this.fb.group({
    firstName: ['', Validators.required],
    surName: ['', Validators.required],
    nationality: ['']
  });

  ngOnInit(): void {
    this.optionMenuService.setOption('authorinsert');
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.authorService.insert(this.form.value).subscribe({
      next: (response: any) => {
        if (response.type === 'success') {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: response.listMessage[0] });
          this.form.reset();
        } else {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: response.listMessage[0] });
        }
      }
    });
  }
}
