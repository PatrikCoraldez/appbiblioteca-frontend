import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { SuggestionList } from './suggestion-list';
import { environment } from '../../../environments/environments';

describe('SuggestionList', () => {
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.urlBase}/booksuggestion`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuggestionList, HttpClientTestingModule]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse el componente', () => {
    const fixture = TestBed.createComponent(SuggestionList);
    fixture.detectChanges();

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success', listBookSuggestion: [] });

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('debería cargar la lista de sugerencias en ngOnInit', () => {
    const fixture = TestBed.createComponent(SuggestionList);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const mockData = [{ idBooksuggestion: '1', title: 'Libro sugerido' }];
    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success', listBookSuggestion: mockData });

    expect(component.listSuggestion).toEqual(mockData);
  });

  it('debería dejar la lista vacía si la respuesta no trae listBookSuggestion', () => {
    const fixture = TestBed.createComponent(SuggestionList);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success' });

    expect(component.listSuggestion).toEqual([]);
  });
});