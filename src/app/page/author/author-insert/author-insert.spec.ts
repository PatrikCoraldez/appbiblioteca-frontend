import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MessageService } from 'primeng/api';
import { AuthorInsert } from './author-insert';
import { environment } from '../../../environments/environments';

describe('AuthorInsert', () => {
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.urlBase}/author`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthorInsert, HttpClientTestingModule],
      providers: [MessageService]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse el componente', () => {
    const fixture = TestBed.createComponent(AuthorInsert);
    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('no debería enviar el formulario si es inválido', () => {
    const fixture = TestBed.createComponent(AuthorInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.onSubmit();

    httpMock.expectNone(`${apiUrl}/insert`);
    expect(component.form.invalid).toBeTrue();
  });

  it('debería enviar el formulario correctamente cuando es válido', () => {
    const fixture = TestBed.createComponent(AuthorInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.form.patchValue({
      firstName: 'Mario',
      surName: 'Vargas Llosa',
      nationality: 'Peruana'
    });

    component.onSubmit();

    const req = httpMock.expectOne(`${apiUrl}/insert`);
    expect(req.request.method).toBe('POST');
    req.flush({ type: 'success', listMessage: ['Autor registrado correctamente.'] });

    expect(component.form.value.firstName).toBeNull();
  });

  it('debería manejar la respuesta de error del backend', () => {
    const fixture = TestBed.createComponent(AuthorInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.form.patchValue({
      firstName: 'Mario',
      surName: 'Vargas Llosa'
    });

    component.onSubmit();

    const req = httpMock.expectOne(`${apiUrl}/insert`);
    req.flush({ type: 'error', listMessage: ['Algo salió mal.'] });

    expect(component.form.value.firstName).toBe('Mario');
  });
});