import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environments';

@Injectable({ providedIn: 'root' })
export class BookSuggestionService {
  private readonly apiUrl = `${environment.urlBase}/booksuggestion`;

  constructor(private readonly http: HttpClient) {}

  getAll() {
    return this.http.get(`${this.apiUrl}/getall`);
  }

  insert(formData: FormData) {
    return this.http.post(`${this.apiUrl}/insert`, formData);
  }

  getByCode(code: string) {
    return this.http.get(`${this.apiUrl}/getbycode/${code}`);
  }

  updateStatus(idBooksuggestion: string, status: string, comment?: string) {
    return this.http.post(`${this.apiUrl}/updatestatus/${idBooksuggestion}`, { status, comment: comment || null });
  }
}