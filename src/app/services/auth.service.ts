import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../environments/environments';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = `${environment.urlBase}/auth`;
  private readonly tokenKey = 'access_token';
  private readonly refreshTokenKey = 'refresh_token';
  private readonly roleKey = 'user_role';
  private readonly usernameKey = 'username';

  private readonly isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
  public readonly isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private readonly http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { username, password }).pipe(
      tap((response: any) => {
        if (response.type === 'success') {
          this.saveTokens(response.accessToken, response.refreshToken);
          this.saveSession(response.username, response.role);
          this.isAuthenticatedSubject.next(true);
        }
      })
    );
  }

  refreshToken(): Observable<any> {
    const currentRefreshToken = localStorage.getItem(this.refreshTokenKey);

    if (!currentRefreshToken) {
      this.logout();
      return new Observable();
    }

    return this.http.post(`${this.apiUrl}/refresh`, { refreshToken: currentRefreshToken }).pipe(
      tap((response: any) => {
        if (response.type === 'success') {
          this.saveTokens(response.accessToken, response.refreshToken);
        } else {
          this.logout();
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.refreshTokenKey);
    localStorage.removeItem(this.roleKey);
    localStorage.removeItem(this.usernameKey);
    this.isAuthenticatedSubject.next(false);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  hasToken(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  getRole(): string | null {
    return localStorage.getItem(this.roleKey);
  }

  getUsername(): string | null {
    return localStorage.getItem(this.usernameKey);
  }

  isAdmin(): boolean {
    return this.getRole() === 'Administrador';
  }

  private saveTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem(this.tokenKey, accessToken);
    localStorage.setItem(this.refreshTokenKey, refreshToken);
  }

  private saveSession(username: string, role: string): void {
    if (username) localStorage.setItem(this.usernameKey, username);
    if (role) localStorage.setItem(this.roleKey, role);
  }
}
