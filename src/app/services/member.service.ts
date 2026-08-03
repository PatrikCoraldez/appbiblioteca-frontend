import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environments';

@Injectable({ providedIn: 'root' })
export class MemberService {
  private readonly apiUrl = `${environment.urlBase}/member`;

  constructor(private readonly http: HttpClient) {}

  search(dni: string) {
    return this.http.get(`${this.apiUrl}/search/${dni}`);
  }

  insert(payload: any) {
    return this.http.post(`${this.apiUrl}/insert`, payload);
  }

  getAll() {
    return this.http.get(`${this.apiUrl}/getall`);
  }
}
