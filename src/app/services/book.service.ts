import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environments';

@Injectable({ providedIn: 'root' })
export class BookService {
  private apiUrl = `${environment.urlBase}/book`;

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get(`${this.apiUrl}/getall`);
  }

  insert(payload: any) {
    return this.http.post(`${this.apiUrl}/insert`, payload);
  }

  search(query: string) {
    return this.http.get(`${this.apiUrl}/search`, { params: { q: query || '' } });
  }
}
