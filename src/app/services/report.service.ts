import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environments';

@Injectable({ providedIn: 'root' })
export class ReportService {
  private apiUrl = `${environment.urlBase}/report`;

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get(`${this.apiUrl}/getall`);
  }

  insert(formData: FormData) {
    return this.http.post(`${this.apiUrl}/insert`, formData);
  }
}
