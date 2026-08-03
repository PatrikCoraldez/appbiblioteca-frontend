import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MemberService } from './member.service';
import { environment } from '../environments/environments';

describe('MemberService', () => {
  let service: MemberService;
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.urlBase}/member`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [MemberService]
    });

    service = TestBed.inject(MemberService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse el servicio', () => {
    expect(service).toBeTruthy();
  });

  it('search debería hacer un GET al endpoint con el dni', () => {
    const mockResponse = { type: 'success', firstName: 'Juan' };

    service.search('12345678').subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${apiUrl}/search/12345678`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('insert debería hacer un POST al endpoint correcto', () => {
    const mockResponse = { type: 'success', listMessage: ['Socio registrado correctamente.'] };
    const payload = { dni: '12345678', firstName: 'Juan', surName: 'Perez' };

    service.insert(payload).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${apiUrl}/insert`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(payload);
    req.flush(mockResponse);
  });

  it('getAll debería hacer un GET al endpoint correcto', () => {
    const mockResponse = { type: 'success', listMember: [] };

    service.getAll().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });
});