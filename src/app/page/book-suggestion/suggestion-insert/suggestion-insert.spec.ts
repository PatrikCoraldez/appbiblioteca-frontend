import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MessageService } from 'primeng/api';
import { SuggestionInsert } from './suggestion-insert';
import { environment } from '../../../environments/environments';

describe('SuggestionInsert', () => {
  let httpMock: HttpTestingController;
  const categoryUrl = `${environment.urlBase}/category`;
  const suggestionUrl = `${environment.urlBase}/booksuggestion`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuggestionInsert, HttpClientTestingModule],
      providers: [MessageService]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  function createAndInit() {
    const fixture = TestBed.createComponent(SuggestionInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const req = httpMock.expectOne(`${categoryUrl}/getall`);
    req.flush({ type: 'success', listCategory: [{ idCategory: 'cat1', name: 'Novela' }] });

    return { fixture, component };
  }

  it('debería crearse el componente y cargar categorías', () => {
    const { component } = createAndInit();

    expect(component).toBeTruthy();
    expect(component.listCategory.length).toBe(1);
  });

  it('no debería enviar el formulario si es inválido', () => {
    const { component } = createAndInit();

    component.onSubmit();

    httpMock.expectNone(`${suggestionUrl}/insert`);
    expect(component.form.invalid).toBeTrue();
  });

  it('debería enviar el formulario correctamente cuando es válido', () => {
    const { component } = createAndInit();

    component.form.patchValue({
      idCategory: 'cat1',
      personFullName: 'Juan Perez',
      title: 'Libro sugerido',
      description: 'Descripción de prueba'
    });

    component.onSubmit();

    const req = httpMock.expectOne(`${suggestionUrl}/insert`);
    expect(req.request.method).toBe('POST');
    req.flush({ type: 'success', listMessage: ['Registro realizado correctamente.'] });

    expect(component.form.value.title).toBeNull();
  });

  it('debería manejar la respuesta de error del backend', () => {
    const { component } = createAndInit();

    component.form.patchValue({
      idCategory: 'cat1',
      personFullName: 'Juan Perez',
      title: 'Libro sugerido',
      description: 'Descripción de prueba'
    });

    component.onSubmit();

    const req = httpMock.expectOne(`${suggestionUrl}/insert`);
    req.flush({ type: 'error', listMessage: ['Algo salió mal.'] });

    expect(component.form.value.title).toBe('Libro sugerido');
  });

  it('onFileSelect debería guardar los archivos seleccionados', () => {
    const { component } = createAndInit();

    const mockFiles = [new File(['contenido'], 'test.pdf')];
    component.onFileSelect({ files: mockFiles });

    expect(component.selectedFiles).toEqual(mockFiles);
  });
});