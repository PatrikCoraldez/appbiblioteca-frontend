import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MessageService } from 'primeng/api';
import { LoanList } from './loan-list';
import { environment } from '../../../environments/environments';

describe('LoanList', () => {
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.urlBase}/loan`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoanList, HttpClientTestingModule],
      providers: [MessageService]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  function createAndInit() {
    const fixture = TestBed.createComponent(LoanList);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const req = httpMock.expectOne(`${apiUrl}/getall`);
    req.flush({ type: 'success', listLoan: [{ idLoan: 'loan1', borrowerFullName: 'Juan Perez' }] });

    return { fixture, component };
  }

  it('debería crearse el componente y cargar los préstamos', () => {
    const { component } = createAndInit();

    expect(component).toBeTruthy();
    expect(component.listLoan.length).toBe(1);
  });

  it('openReturnDialog debería abrir el diálogo con el id correcto', () => {
    const { component } = createAndInit();

    component.openReturnDialog('loan1');

    expect(component.returnDialogVisible).toBeTrue();
    expect(component.selectedLoanId).toBe('loan1');
    expect(component.returnNotes).toBe('');
  });

  it('confirmReturn no debería hacer nada si no hay selectedLoanId', () => {
    const { component } = createAndInit();

    component.confirmReturn();

    httpMock.expectNone(`${apiUrl}/return/loan1`);
  });

  it('confirmReturn exitoso debería cerrar el diálogo y recargar la lista', () => {
    const { component } = createAndInit();

    component.openReturnDialog('loan1');
    component.returnNotes = 'Buen estado';
    component.confirmReturn();

    const returnReq = httpMock.expectOne(`${apiUrl}/return/loan1`);
    returnReq.flush({ type: 'success', listMessage: ['Devolución registrada correctamente.'] });

    expect(component.returnDialogVisible).toBeFalse();

    const reloadReq = httpMock.expectOne(`${apiUrl}/getall`);
    reloadReq.flush({ type: 'success', listLoan: [] });
  });

  it('confirmReturn con error debería mantener el diálogo abierto', () => {
    const { component } = createAndInit();

    component.openReturnDialog('loan1');
    component.confirmReturn();

    const returnReq = httpMock.expectOne(`${apiUrl}/return/loan1`);
    returnReq.flush({ type: 'error', listMessage: ['Algo salió mal.'] });

    expect(component.returnDialogVisible).toBeTrue();
  });
});