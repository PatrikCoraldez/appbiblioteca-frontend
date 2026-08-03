import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthorList } from './author-list';
import { environment } from '../../../environments/environments';

describe('AuthorList', () => {
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.urlBase}/author`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthorList, HttpClientTestingModule]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse el componente', () => {
    const fixture = TestBed.createComponent(AuthorList);
    fixture.detectChanges();

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success', listAuthor: [] });

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('debería cargar la lista de autores en ngOnInit', () => {
    const fixture = TestBed.createComponent(AuthorList);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const mockData = [{ idAuthor: '1', firstName: 'Mario', surName: 'Vargas Llosa' }];
    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success', listAuthor: mockData });

    expect(component.listAuthor).toEqual(mockData);
  });

  it('debería dejar la lista vacía si la respuesta no trae listAuthor', () => {
    const fixture = TestBed.createComponent(AuthorList);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success' });

    expect(component.listAuthor).toEqual([]);
  });
});