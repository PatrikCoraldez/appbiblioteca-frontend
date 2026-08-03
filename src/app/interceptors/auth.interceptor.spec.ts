import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptorsFromDi, HTTP_INTERCEPTORS } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from '../services/auth.service';
import { AuthInterceptor } from './auth.interceptor';
import { environment } from '../environments/environments';
import { Observable } from 'rxjs';

describe('AuthInterceptor', () => {
  let httpClient: HttpClient;
  let httpMock: HttpTestingController;
  let authServiceSpy: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['getToken', 'refreshToken', 'logout']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
      ]
    });

    httpClient = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería agregar el token a las peticiones normales', () => {
    authServiceSpy.getToken.and.returnValue('miToken');

    httpClient.get(`${environment.urlBase}/book/getall`).subscribe();

    const req = httpMock.expectOne(`${environment.urlBase}/book/getall`);
    expect(req.request.headers.get('Authorization')).toBe('Bearer miToken');
    req.flush({});
  });

  it('no debería agregar el token a la petición de login', () => {
    httpClient.post(`${environment.urlBase}/auth/login`, {}).subscribe();

    const req = httpMock.expectOne(`${environment.urlBase}/auth/login`);
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush({});
  });

  it('debería intentar refrescar el token en un 401 y reintentar la petición', () => {
    authServiceSpy.getToken.and.returnValue('viejoToken');
    authServiceSpy.refreshToken.and.returnValue(
      new Observable((subscriber: any) => {
        subscriber.next({ type: 'success', accessToken: 'nuevoToken' });
        subscriber.complete();
      })
    );

    httpClient.get(`${environment.urlBase}/book/getall`).subscribe();

    const req1 = httpMock.expectOne(`${environment.urlBase}/book/getall`);
    req1.flush('Unauthorized', { status: 401, statusText: 'Unauthorized' });

    const req2 = httpMock.expectOne(`${environment.urlBase}/book/getall`);
    expect(req2.request.headers.get('Authorization')).toBe('Bearer nuevoToken');
    req2.flush({});
  });
});