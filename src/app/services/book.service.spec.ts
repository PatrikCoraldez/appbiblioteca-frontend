import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { BookService } from './book.service';
import { environment } from '../environments/environments';

describe('BookService', () => {
  let service: BookService;
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.urlBase}/book`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [BookService]
    });

    service = TestBed.inject(BookService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse el servicio', () => {
    expect(service).toBeTruthy();
  });

  it('getAll debería hacer un GET al endpoint correcto', () => {
    const mockResponse = { type: 'success', listBook: [] };

    service.getAll().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('insert debería hacer un POST al endpoint correcto', () => {
    const mockResponse = { type: 'success', listMessage: ['Libro registrado correctamente.'] };
    const payload = { title: 'Cien años de soledad', totalCopies: 5 };

    service.insert(payload).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${apiUrl}/insert`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(payload);
    req.flush(mockResponse);
  });

  it('search debería hacer un GET con el parámetro q', () => {
    const mockResponse = { type: 'success', listBook: [] };

    service.search('soledad').subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(r => r.url === `${apiUrl}/search` && r.params.get('q') === 'soledad');
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('search con query vacío debería enviar q como string vacío', () => {
    const mockResponse = { type: 'success', listBook: [] };

    service.search('').subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(r => r.url === `${apiUrl}/search` && r.params.get('q') === '');
    req.flush(mockResponse);
  });
});