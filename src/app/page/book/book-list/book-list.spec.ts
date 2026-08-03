import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { BookList } from './book-list';
import { environment } from '../../../environments/environments';

describe('BookList', () => {
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.urlBase}/book`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookList, HttpClientTestingModule]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse el componente', () => {
    const fixture = TestBed.createComponent(BookList);
    fixture.detectChanges();

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success', listBook: [] });

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('debería cargar la lista de libros en ngOnInit', () => {
    const fixture = TestBed.createComponent(BookList);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const mockData = [{ idBook: '1', title: 'Cien años de soledad' }];
    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success', listBook: mockData });

    expect(component.listBook).toEqual(mockData);
  });

  it('debería dejar la lista vacía si la respuesta no trae listBook', () => {
    const fixture = TestBed.createComponent(BookList);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success' });

    expect(component.listBook).toEqual([]);
  });
});