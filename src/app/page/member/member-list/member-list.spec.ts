import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MemberList } from './member-list';
import { environment } from '../../../environments/environments';

describe('MemberList', () => {
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.urlBase}/member`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemberList, HttpClientTestingModule]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse el componente', () => {
    const fixture = TestBed.createComponent(MemberList);
    fixture.detectChanges();

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success', listMember: [] });

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('debería cargar la lista de socios en ngOnInit', () => {
    const fixture = TestBed.createComponent(MemberList);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const mockData = [{ idMember: '1', firstName: 'Juan', surName: 'Perez' }];
    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success', listMember: mockData });

    expect(component.listMember).toEqual(mockData);
  });

  it('debería dejar la lista vacía si la respuesta no trae listMember', () => {
    const fixture = TestBed.createComponent(MemberList);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success' });

    expect(component.listMember).toEqual([]);
  });
});