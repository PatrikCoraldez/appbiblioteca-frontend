import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MessageService } from 'primeng/api';
import { BookInsert } from './book-insert';
import { environment } from '../../../environments/environments';

describe('BookInsert', () => {
  let httpMock: HttpTestingController;
  const categoryUrl = `${environment.urlBase}/category`;
  const authorUrl = `${environment.urlBase}/author`;
  const bookUrl = `${environment.urlBase}/book`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookInsert, HttpClientTestingModule],
      providers: [MessageService]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  function createAndInit() {
    const fixture = TestBed.createComponent(BookInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const catReq = httpMock.expectOne(`${categoryUrl}/getall`);
    catReq.flush({ type: 'success', listCategory: [{ idCategory: 'cat1', name: 'Novela' }] });

    const authorReq = httpMock.expectOne(`${authorUrl}/getall`);
    authorReq.flush({ type: 'success', listAuthor: [{ idAuthor: 'author1', firstName: 'Mario', surName: 'Vargas Llosa' }] });

    return { fixture, component };
  }

  it('debería crearse el componente y cargar categorías y autores', () => {
    const { component } = createAndInit();

    expect(component).toBeTruthy();
    expect(component.listCategory.length).toBe(1);
    expect(component.listAuthor.length).toBe(1);
    expect(component.listAuthor[0].fullName).toBe('Mario Vargas Llosa');
  });

  it('no debería enviar el formulario si es inválido', () => {
    const { component } = createAndInit();

    component.onSubmit();

    httpMock.expectNone(`${bookUrl}/insert`);
    expect(component.form.invalid).toBeTrue();
  });

  it('debería enviar el formulario correctamente cuando es válido', () => {
    const { component } = createAndInit();

    component.form.patchValue({
      idCategory: 'cat1',
      idAuthorList: ['author1'],
      title: 'Cien años de soledad',
      totalCopies: 5
    });

    component.onSubmit();

    const req = httpMock.expectOne(`${bookUrl}/insert`);
    expect(req.request.method).toBe('POST');
    req.flush({ type: 'success', listMessage: ['Libro registrado correctamente.'] });

    expect(component.form.value.title).toBeNull();
    expect(component.form.value.totalCopies).toBe(1);
  });

  it('debería manejar la respuesta de error del backend', () => {
    const { component } = createAndInit();

    component.form.patchValue({
      idCategory: 'cat1',
      idAuthorList: ['author1'],
      title: 'Cien años de soledad',
      totalCopies: 5
    });

    component.onSubmit();

    const req = httpMock.expectOne(`${bookUrl}/insert`);
    req.flush({ type: 'error', listMessage: ['Algo salió mal.'] });

    expect(component.form.value.title).toBe('Cien años de soledad');
  });
});