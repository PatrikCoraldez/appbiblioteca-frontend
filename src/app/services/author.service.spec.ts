import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthorService } from './author.service';
import { environment } from '../environments/environments';

describe('AuthorService', () => {
  let service: AuthorService;
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.urlBase}/author`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthorService]
    });

    service = TestBed.inject(AuthorService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse el servicio', () => {
    expect(service).toBeTruthy();
  });

  it('getAll debería hacer un GET al endpoint correcto', () => {
    const mockResponse = { type: 'success', listAuthor: [] };

    service.getAll().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('insert debería hacer un POST al endpoint correcto', () => {
    const mockResponse = { type: 'success', listMessage: ['Autor registrado correctamente.'] };
    const payload = { firstName: 'Mario', surName: 'Vargas Llosa' };

    service.insert(payload).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${apiUrl}/insert`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(payload);
    req.flush(mockResponse);
  });
});