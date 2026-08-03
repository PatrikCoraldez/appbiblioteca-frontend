import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { LoginComponent } from './login.component';
import { environment } from '../../environments/environments';

describe('LoginComponent', () => {
  let httpMock: HttpTestingController;
  let router: Router;
  const apiUrl = `${environment.urlBase}/auth`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent, HttpClientTestingModule],
      providers: [MessageService, { provide: Router, useValue: { navigate: jasmine.createSpy('navigate') } }]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse el componente', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('no debería enviar si el formulario es inválido', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.onSubmit();

    httpMock.expectNone(`${apiUrl}/login`);
    expect(component.loginForm.invalid).toBeTrue();
  });

  it('login exitoso debería navegar a la raíz', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.loginForm.patchValue({ username: 'juan', password: 'clave123' });
    component.onSubmit();

    const req = httpMock.expectOne(`${apiUrl}/login`);
    expect(req.request.method).toBe('POST');
    req.flush({ type: 'success', accessToken: 'token123', refreshToken: 'refresh123', username: 'juan', role: 'Administrador' });

    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });

  it('login fallido no debería navegar', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.loginForm.patchValue({ username: 'juan', password: 'malaClave' });
    component.onSubmit();

    const req = httpMock.expectOne(`${apiUrl}/login`);
    req.flush({ type: 'error', listMessage: ['Credenciales inválidas.'] });

    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('error de red debería manejarse sin romper', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.loginForm.patchValue({ username: 'juan', password: 'clave123' });
    component.onSubmit();

    const req = httpMock.expectOne(`${apiUrl}/login`);
    req.error(new ProgressEvent('error'));

    expect(router.navigate).not.toHaveBeenCalled();
  });
});