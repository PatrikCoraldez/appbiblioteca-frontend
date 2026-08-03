import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environments';

@Injectable({ providedIn: 'root' })
export class IncidentService {
  private readonly apiUrl = `${environment.urlBase}/incident`;

  constructor(private readonly http: HttpClient) {}

  getAll() {
    return this.http.get(`${this.apiUrl}/getall`);
  }

  insert(formData: FormData) {
    return this.http.post(`${this.apiUrl}/insert`, formData);
  }
}
