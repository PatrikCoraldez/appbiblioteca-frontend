import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MessageService } from 'primeng/api';
import { LoanInsert } from './loan-insert';
import { environment } from '../../../environments/environments';

describe('LoanInsert', () => {
  let httpMock: HttpTestingController;
  const bookUrl = `${environment.urlBase}/book`;
  const memberUrl = `${environment.urlBase}/member`;
  const loanUrl = `${environment.urlBase}/loan`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoanInsert, HttpClientTestingModule],
      providers: [MessageService]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse el componente', () => {
    const fixture = TestBed.createComponent(LoanInsert);
    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('filterBooks debería buscar libros después del debounce', fakeAsync(() => {
    const fixture = TestBed.createComponent(LoanInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.filterBooks({ query: 'soledad' });
    expect(component.searchingBooks).toBeTrue();

    tick(300);

    const req = httpMock.expectOne(`${bookUrl}/search?q=soledad`);
    req.flush({ type: 'success', listBook: [{ idBook: 'book1', title: 'Cien años de soledad' }] });

    expect(component.filteredBooks.length).toBe(1);
    expect(component.searchingBooks).toBeFalse();
  }));

  it('onBookSelect debería actualizar el idBook del loanForm', () => {
    const fixture = TestBed.createComponent(LoanInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.onBookSelect({ value: { idBook: 'book1' } });

    expect(component.loanForm.value.idBook).toBe('book1');
  });

  it('onSearchDni no debería buscar si el dni es inválido', () => {
    const fixture = TestBed.createComponent(LoanInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.onSearchDni();

    httpMock.expectNone(`${memberUrl}/search/`);
    expect(component.dniForm.invalid).toBeTrue();
  });

  it('onSearchDni con socio encontrado debería llenar memberData', () => {
    const fixture = TestBed.createComponent(LoanInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.dniForm.patchValue({ dni: '12345678' });
    component.onSearchDni();

    const req = httpMock.expectOne(`${memberUrl}/search/12345678`);
    req.flush({ type: 'success', firstName: 'Juan', surName: 'Perez' });

    expect(component.memberFound).toBeTrue();
    expect(component.searched).toBeTrue();
    expect(component.memberData.firstName).toBe('Juan');
  });

  it('onSearchDni con socio no encontrado debería resetear memberForm', () => {
    const fixture = TestBed.createComponent(LoanInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.dniForm.patchValue({ dni: '12345678' });
    component.onSearchDni();

    const req = httpMock.expectOne(`${memberUrl}/search/12345678`);
    req.flush({ type: 'error', listMessage: ['No encontrado.'] });

    expect(component.memberFound).toBeFalse();
    expect(component.memberData).toBeNull();
  });

  it('onChangeDni debería resetear el estado de búsqueda', () => {
    const fixture = TestBed.createComponent(LoanInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.searched = true;
    component.memberFound = true;
    component.selectedBook = { idBook: 'book1' };

    component.onChangeDni();

    expect(component.searched).toBeFalse();
    expect(component.memberFound).toBeFalse();
    expect(component.selectedBook).toBeNull();
  });

  it('canSubmitLoan debería ser falso si no se ha buscado el dni', () => {
    const fixture = TestBed.createComponent(LoanInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.canSubmitLoan).toBeFalse();
  });

  it('onSubmit no debería enviar si canSubmitLoan es falso', () => {
    const fixture = TestBed.createComponent(LoanInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.onSubmit();

    httpMock.expectNone(`${loanUrl}/insert`);
  });

  it('onSubmit con socio existente debería enviar el préstamo correctamente', () => {
    const fixture = TestBed.createComponent(LoanInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.dniForm.patchValue({ dni: '12345678' });
    component.onSearchDni();
    const searchReq = httpMock.expectOne(`${memberUrl}/search/12345678`);
    searchReq.flush({ type: 'success', firstName: 'Juan' });

    component.loanForm.patchValue({ idBook: 'book1' });

    component.onSubmit();

    const req = httpMock.expectOne(`${loanUrl}/insert`);
    expect(req.request.method).toBe('POST');
    req.flush({ type: 'success', listMessage: ['Préstamo registrado correctamente.'] });

    expect(component.searched).toBeFalse();
  });

  it('onSubmit con socio nuevo debería incluir los datos del memberForm', () => {
    const fixture = TestBed.createComponent(LoanInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.dniForm.patchValue({ dni: '87654321' });
    component.onSearchDni();
    const searchReq = httpMock.expectOne(`${memberUrl}/search/87654321`);
    searchReq.flush({ type: 'error' });

    component.loanForm.patchValue({ idBook: 'book1' });
    component.memberForm.patchValue({ firstName: 'Ana', surName: 'Gomez' });

    component.onSubmit();

    const req = httpMock.expectOne(`${loanUrl}/insert`);
    expect(req.request.body.firstName).toBe('Ana');
    req.flush({ type: 'success', listMessage: ['Préstamo registrado correctamente.'] });
  });

  it('onSubmit con respuesta de error debería mostrar mensaje de error', () => {
    const fixture = TestBed.createComponent(LoanInsert);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.dniForm.patchValue({ dni: '12345678' });
    component.onSearchDni();
    const searchReq = httpMock.expectOne(`${memberUrl}/search/12345678`);
    searchReq.flush({ type: 'success', firstName: 'Juan' });

    component.loanForm.patchValue({ idBook: 'book1' });

    component.onSubmit();

    const req = httpMock.expectOne(`${loanUrl}/insert`);
    req.flush({ type: 'error', listMessage: ['El libro no está disponible.'] });

    expect(component.searched).toBeTrue();
  });
});