import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environments';

@Injectable({ providedIn: 'root' })
export class AuthorService {
  private readonly apiUrl = `${environment.urlBase}/author`;

  constructor(private readonly http: HttpClient) {}

  getAll() {
    return this.http.get(`${this.apiUrl}/getall`);
  }

  insert(payload: any) {
    return this.http.post(`${this.apiUrl}/insert`, payload);
  }
}
