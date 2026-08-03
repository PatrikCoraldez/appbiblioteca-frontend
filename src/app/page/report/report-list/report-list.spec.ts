import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ReportList } from './report-list';
import { environment } from '../../../environments/environments';

describe('ReportList', () => {
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.urlBase}/report`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportList, HttpClientTestingModule]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse el componente', () => {
    const fixture = TestBed.createComponent(ReportList);
    const component = fixture.componentInstance;

    fixture.detectChanges();

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success', listReport: [] });

    expect(component).toBeTruthy();
  });

  it('debería cargar la lista de reportes en ngOnInit', () => {
    const fixture = TestBed.createComponent(ReportList);
    const component = fixture.componentInstance;

    fixture.detectChanges();

    const mockData = [{ idReport: '1', code: 'REP-001', description: 'Prueba' }];
    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success', listReport: mockData });

    expect(component.listReport).toEqual(mockData);
  });

  it('debería dejar la lista vacía si la respuesta no trae listReport', () => {
    const fixture = TestBed.createComponent(ReportList);
    const component = fixture.componentInstance;

    fixture.detectChanges();

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success' });

    expect(component.listReport).toEqual([]);
  });
});