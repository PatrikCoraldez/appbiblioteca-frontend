import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { roleGuard } from './role.guard';

describe('roleGuard', () => {
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['getRole']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    });
  });

  it('debería permitir el acceso si el rol está permitido', () => {
    authServiceSpy.getRole.and.returnValue('Administrador');
    const guard = roleGuard(['Administrador']);

    const result = TestBed.runInInjectionContext(() => guard({} as any, {} as any));

    expect(result).toBeTrue();
    expect(routerSpy.navigate).not.toHaveBeenCalled();
  });

  it('debería redirigir a la raíz si el rol no está permitido', () => {
    authServiceSpy.getRole.and.returnValue('Bibliotecario');
    const guard = roleGuard(['Administrador']);

    const result = TestBed.runInInjectionContext(() => guard({} as any, {} as any));

    expect(result).toBeFalse();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/']);
  });

  it('debería redirigir a la raíz si no hay rol', () => {
    authServiceSpy.getRole.and.returnValue(null);
    const guard = roleGuard(['Administrador']);

    const result = TestBed.runInInjectionContext(() => guard({} as any, {} as any));

    expect(result).toBeFalse();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/']);
  });
});