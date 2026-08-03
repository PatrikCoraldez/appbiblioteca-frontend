import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { IncidentService } from './incident.service';
import { environment } from '../environments/environments';

describe('IncidentService', () => {
  let service: IncidentService;
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.urlBase}/incident`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [IncidentService]
    });

    service = TestBed.inject(IncidentService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse el servicio', () => {
    expect(service).toBeTruthy();
  });

  it('getAll debería hacer un GET al endpoint correcto', () => {
    const mockResponse = { type: 'success', listIncident: [] };

    service.getAll().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('insert debería hacer un POST al endpoint correcto con FormData', () => {
    const mockResponse = { type: 'success', listMessage: ['Registro realizado correctamente.'] };
    const formData = new FormData();
    formData.append('description', 'Prueba');

    service.insert(formData).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${apiUrl}/insert`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toBe(formData);
    req.flush(mockResponse);
  });
});