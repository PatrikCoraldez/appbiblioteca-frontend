import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { IncidentList } from './incident-list';
import { environment } from '../../../environments/environments';

describe('IncidentList', () => {
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.urlBase}/incident`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncidentList, HttpClientTestingModule]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse el componente', () => {
    const fixture = TestBed.createComponent(IncidentList);
    const component = fixture.componentInstance;

    fixture.detectChanges();

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success', listIncident: [] });

    expect(component).toBeTruthy();
  });

  it('debería cargar la lista de incidencias en ngOnInit', () => {
    const fixture = TestBed.createComponent(IncidentList);
    const component = fixture.componentInstance;

    fixture.detectChanges();

    const mockData = [{ idIncident: '1', code: 'INC-001', description: 'Prueba' }];
    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success', listIncident: mockData });

    expect(component.listIncident).toEqual(mockData);
  });

  it('debería dejar la lista vacía si la respuesta no trae listIncident', () => {
    const fixture = TestBed.createComponent(IncidentList);
    const component = fixture.componentInstance;

    fixture.detectChanges();

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success' });

    expect(component.listIncident).toEqual([]);
  });
});