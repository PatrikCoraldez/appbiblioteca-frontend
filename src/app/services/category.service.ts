import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environments';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly apiUrl = `${environment.urlBase}/category`;

  constructor(private readonly http: HttpClient) {}

  getAll() {
    return this.http.get(`${this.apiUrl}/getall`);
  }

  insert(payload: any) {
    return this.http.post(`${this.apiUrl}/insert`, payload);
  }
}