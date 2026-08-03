import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environments';

@Injectable({ providedIn: 'root' })
export class LoanService {
  private readonly apiUrl = `${environment.urlBase}/loan`;

  constructor(private readonly http: HttpClient) {}

  getAll() {
    return this.http.get(`${this.apiUrl}/getall`);
  }

  insert(payload: any) {
    return this.http.post(`${this.apiUrl}/insert`, payload);
  }

  returnBook(idLoan: string, returnNotes?: string) {
    return this.http.post(`${this.apiUrl}/return/${idLoan}`, { returnNotes: returnNotes || null });
  }
}
