import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { App } from './app';

import { AuthService } from './services/auth.service';
import { LoanService } from './services/loan.service';
import { OptionMenuService } from './observable/option-menu/option-menu.service';
import { Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';

describe('App Component', () => {
  let component: App;
  let fixture: ComponentFixture<App>;

  let mockAuthService: any;
  let mockLoanService: any;
  let mockOptionMenuService: any;
  let mockRouter: any;
  let mockMessageService: any;

  beforeEach(async () => {
    mockAuthService = {
      getUsername: () => 'Usuario Prueba',
      getRole: () => 'Administrador',
      isAdmin: () => true,
      logout: jasmine.createSpy('logout')
    };

    mockLoanService = {
      getAll: () => of({ listLoan: [] })
    };

    mockOptionMenuService = {
      data$: () => of('')
    };

    mockRouter = {
      url: '/',
      navigate: jasmine.createSpy('navigate')
    };

    mockMessageService = {
      add: jasmine.createSpy('add')
    };

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        { provide: AuthService, useValue: mockAuthService },
        { provide: LoanService, useValue: mockLoanService },
        { provide: OptionMenuService, useValue: mockOptionMenuService },
        { provide: Router, useValue: mockRouter },
        { provide: MessageService, useValue: mockMessageService },
        ConfirmationService
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should have menu options defined', () => {
    expect(component.menuOptions).toBeDefined();
    expect(component.menuOptions.length).toBeGreaterThan(0);
  });

  it('should call logout and navigate to /login', () => {
    component.doLogout();

    expect(mockAuthService.logout).toHaveBeenCalled();
    expect(mockMessageService.add).toHaveBeenCalled();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/login']);
  });
});