import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { environment } from '../environments/environments';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.urlBase}/auth`;

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('debería crearse el servicio', () => {
    expect(service).toBeTruthy();
  });

  it('login exitoso debería guardar tokens y sesión', () => {
    const mockResponse = {
      type: 'success',
      accessToken: 'access123',
      refreshToken: 'refresh123',
      username: 'juan',
      role: 'Administrador'
    };

    service.login('juan', 'clave123').subscribe(response => {
      expect(response).toEqual(mockResponse);
      expect(localStorage.getItem('access_token')).toBe('access123');
      expect(localStorage.getItem('refresh_token')).toBe('refresh123');
      expect(localStorage.getItem('username')).toBe('juan');
      expect(localStorage.getItem('user_role')).toBe('Administrador');
    });

    const req = httpMock.expectOne(`${apiUrl}/login`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('login fallido no debería guardar tokens', () => {
    const mockResponse = { type: 'error', listMessage: ['Credenciales inválidas.'] };

    service.login('juan', 'malaClave').subscribe(response => {
      expect(response).toEqual(mockResponse);
      expect(localStorage.getItem('access_token')).toBeNull();
    });

    const req = httpMock.expectOne(`${apiUrl}/login`);
    req.flush(mockResponse);
  });

  it('logout debería limpiar el localStorage', () => {
    localStorage.setItem('access_token', 'token123');
    localStorage.setItem('refresh_token', 'refresh123');
    localStorage.setItem('user_role', 'Administrador');
    localStorage.setItem('username', 'juan');

    service.logout();

    expect(localStorage.getItem('access_token')).toBeNull();
    expect(localStorage.getItem('refresh_token')).toBeNull();
    expect(localStorage.getItem('user_role')).toBeNull();
    expect(localStorage.getItem('username')).toBeNull();
  });

  it('getToken debería retornar el token guardado', () => {
    localStorage.setItem('access_token', 'miToken');
    expect(service.getToken()).toBe('miToken');
  });

  it('hasToken debería retornar true si hay token', () => {
    localStorage.setItem('access_token', 'miToken');
    expect(service.hasToken()).toBeTrue();
  });

  it('hasToken debería retornar false si no hay token', () => {
    expect(service.hasToken()).toBeFalse();
  });

  it('getRole debería retornar el rol guardado', () => {
    localStorage.setItem('user_role', 'Administrador');
    expect(service.getRole()).toBe('Administrador');
  });

  it('getUsername debería retornar el username guardado', () => {
    localStorage.setItem('username', 'juan');
    expect(service.getUsername()).toBe('juan');
  });

  it('isAdmin debería retornar true si el rol es Administrador', () => {
    localStorage.setItem('user_role', 'Administrador');
    expect(service.isAdmin()).toBeTrue();
  });

  it('isAdmin debería retornar false si el rol no es Administrador', () => {
    localStorage.setItem('user_role', 'Bibliotecario');
    expect(service.isAdmin()).toBeFalse();
  });

  it('refreshToken sin refresh token guardado debería hacer logout', () => {
    const result = service.refreshToken();
    expect(localStorage.getItem('access_token')).toBeNull();
    expect(result).toBeTruthy();
  });

  it('refreshToken exitoso debería actualizar los tokens', () => {
    localStorage.setItem('refresh_token', 'oldRefresh');

    const mockResponse = {
      type: 'success',
      accessToken: 'newAccess',
      refreshToken: 'newRefresh'
    };

    service.refreshToken().subscribe(response => {
      expect(response).toEqual(mockResponse);
      expect(localStorage.getItem('access_token')).toBe('newAccess');
    });

    const req = httpMock.expectOne(`${apiUrl}/refresh`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('refreshToken fallido debería hacer logout', () => {
    localStorage.setItem('refresh_token', 'oldRefresh');
    localStorage.setItem('access_token', 'oldAccess');

    const mockResponse = { type: 'error' };

    service.refreshToken().subscribe(() => {
      expect(localStorage.getItem('access_token')).toBeNull();
    });

    const req = httpMock.expectOne(`${apiUrl}/refresh`);
    req.flush(mockResponse);
  });
});