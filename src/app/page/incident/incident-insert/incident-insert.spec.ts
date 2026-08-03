import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MessageService } from 'primeng/api';
import { IncidentInsert } from './incident-insert';
import { environment } from '../../../environments/environments';

describe('IncidentInsert', () => {
  let httpMock: HttpTestingController;
  const categoryUrl = `${environment.urlBase}/category`;
  const bookUrl = `${environment.urlBase}/book`;
  const incidentUrl = `${environment.urlBase}/incident`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncidentInsert, HttpClientTestingModule],
      providers: [MessageService]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  function createAndInit() {
    const fixture = TestBed.createComponent(IncidentInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const catReq = httpMock.expectOne(`${categoryUrl}/getall`);
    catReq.flush({ type: 'success', listCategory: [{ idCategory: 'cat1', name: 'Daño' }] });

    const bookReq = httpMock.expectOne(`${bookUrl}/getall`);
    bookReq.flush({ type: 'success', listBook: [{ idBook: 'book1', title: 'Libro 1' }] });

    return { fixture, component };
  }

  it('debería crearse el componente y cargar categorías y libros', () => {
    const { component } = createAndInit();

    expect(component).toBeTruthy();
    expect(component.listCategory.length).toBe(1);
    expect(component.listBook.length).toBe(1);
  });

it('no debería enviar el formulario si es inválido', () => {
    const { component } = createAndInit();

    component.onSubmit();

    httpMock.expectNone(`${incidentUrl}/insert`);
    expect(component.form.invalid).toBeTrue();
});

  it('debería enviar el formulario correctamente cuando es válido', () => {
    const { component } = createAndInit();

    component.form.patchValue({
      idCategory: 'cat1',
      reporterFullName: 'Juan Perez',
      description: 'Incidente de prueba',
      issueDate: new Date('2026-01-15')
    });

    component.onSubmit();

    const req = httpMock.expectOne(`${incidentUrl}/insert`);
    expect(req.request.method).toBe('POST');
    req.flush({ type: 'success', listMessage: ['Registro realizado correctamente.'] });

    expect(component.form.value.reporterFullName).toBeNull();
  });

  it('debería manejar la respuesta de error del backend', () => {
    const { component } = createAndInit();

    component.form.patchValue({
      idCategory: 'cat1',
      reporterFullName: 'Juan Perez',
      description: 'Incidente de prueba',
      issueDate: new Date('2026-01-15')
    });

    component.onSubmit();

    const req = httpMock.expectOne(`${incidentUrl}/insert`);
    req.flush({ type: 'error', listMessage: ['Algo salió mal.'] });

    expect(component.form.value.reporterFullName).toBe('Juan Perez');
  });

  it('onFileSelect debería guardar los archivos seleccionados', () => {
    const { component } = createAndInit();

    const mockFiles = [new File(['contenido'], 'test.pdf')];
    component.onFileSelect({ files: mockFiles });

    expect(component.selectedFiles).toEqual(mockFiles);
  });
});