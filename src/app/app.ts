import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { AvatarModule } from 'primeng/avatar';
import { MenuItem, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { OptionMenuService } from './observable/option-menu/option-menu.service';
import { delay } from 'rxjs';
import { AuthService } from './services/auth.service';
import { LoanService } from './services/loan.service';

@Component({
	selector: 'app-root',
	standalone: true,
	imports: [
		CommonModule,
		RouterOutlet,
		RouterModule,
		ButtonModule,
		MenuModule,
		AvatarModule,
		ToastModule,
		ConfirmDialogModule
	],
	templateUrl: './app.html',
	styleUrls: ['./app.css']
})
export class App implements OnInit {
	private readonly changeDetectorRef = inject(ChangeDetectorRef);
	private readonly messageService = inject(MessageService);
	private readonly optionMenuService = inject(OptionMenuService);
	private readonly authService = inject(AuthService);
	private readonly loanService = inject(LoanService);
	public router = inject(Router);

	// 'roles: []' significa visible para cualquier usuario autenticado
	menuOptions: any[] = [
		{ id: 'categoryinsert', route: '/category/insert', icon: 'tags', text: 'Nueva Categoría', roles: ['Administrador'], active: false },
		{ id: '', route: '/', icon: 'home', text: 'Inicio', roles: [], active: false },
		{ id: 'bookgetall', route: '/book/getall', icon: 'book', text: 'Catálogo', roles: [], active: false },
		{ id: 'bookinsert', route: '/book/insert', icon: 'plus', text: 'Nuevo Libro', roles: ['Administrador'], active: false },
		{ id: 'authorinsert', route: '/author/insert', icon: 'user-plus', text: 'Nuevo Autor', roles: ['Administrador'], active: false },
		{ id: 'authorgetall', route: '/author/getall', icon: 'users', text: 'Autores', roles: ['Administrador'], active: false },
		{ id: 'loaninsert', route: '/loan/insert', icon: 'send', text: 'Préstamos', roles: ['Administrador'], active: false },
		{ id: 'loangetall', route: '/loan/getall', icon: 'list', text: 'Listado Préstamos', roles: ['Administrador'], active: false },
		{ id: 'membergetall', route: '/member/getall', icon: 'users', text: 'Lectores', roles: ['Administrador'], active: false },
		{ id: 'suggestioninsert', route: '/booksuggestion/insert', icon: 'bookmark', text: 'Sugerencias', roles: [], active: false },
		{ id: 'suggestiongetall', route: '/booksuggestion/getall', icon: 'list', text: 'Listado Sugerencias', roles: [], active: false },
		{ id: 'reportinsert', route: '/report/insert', icon: 'exclamation-triangle', text: 'Reportes', roles: [], active: false },
		{ id: 'reportgetall', route: '/report/getall', icon: 'list', text: 'Listado Reportes', roles: [], active: false }
	];

	profileItems: MenuItem[] = [
		{ label: 'Mi Perfil', icon: 'pi pi-user' },
		{ label: 'Ajustes', icon: 'pi pi-sliders-h' },
		{ separator: true },
		{
			label: 'Cerrar Sesión',
			icon: 'pi pi-sign-out',
			command: () => {
				this.doLogout();
			}
		}
	];

	overdueCount = 0;

	// IMPORTANTE: estos ya NO son getters. Un getter usado en un binding de
	// plantilla (ej. [model]="mainMenuItems") se vuelve a ejecutar en cada
	// ciclo de detección de cambios y, como .filter()/.map() devuelven un
	// arreglo NUEVO cada vez, PrimeNG cree que el modelo del menú "cambió"
	// en cada ciclo y se re-renderiza sin parar -> la pestaña se congela
	// apenas se abre el menú. Por eso se calculan una sola vez y se
	// actualizan solo cuando algo realmente cambia (rol, ruta activa, etc).
	mainMenuItems: MenuItem[] = [];
	notificationItems: MenuItem[] = [];

	get displayName(): string {
		return this.authService.getUsername() || 'Usuario';
	}

	get roleLabel(): string {
		return this.authService.getRole() || '';
	}

	ngOnInit(): void {
		const currentRoute = this.router.url;
		if (currentRoute === '/login') {
			return;
		}

		this.refreshMainMenu();
		this.refreshNotifications();

		this.optionMenuService.data$().pipe(delay(0)).subscribe({
			next: (response: any) => {
	this.menuOptions.forEach(x => x.active = false);

				this.menuOptions.every((element: any) => {
					if (element.id == response) {
						element.active = true;
						return false;
					}
					return true;
				});

				this.refreshMainMenu();
				this.changeDetectorRef.markForCheck();
			}
		});

		if (this.authService.isAdmin()) {
			this.loanService.getAll().subscribe({
				next: (response: any) => {
					const listLoan = response.listLoan || [];
					this.overdueCount = listLoan.filter((loan: any) => loan.status === 'Vencido').length;
					this.refreshNotifications();
					this.changeDetectorRef.markForCheck();
				}
			});
		}
	}

	private visibleMenuOptions(): any[] {
		const role = this.authService.getRole();
		return this.menuOptions.filter(item => item.roles.length === 0 || (role && item.roles.includes(role)));
	}

	private refreshMainMenu(): void {
		this.mainMenuItems = this.visibleMenuOptions().map(item => ({
			label: item.text,
			icon: `pi pi-${item.icon}`,
			routerLink: item.route
		}));
	}

	private refreshNotifications(): void {
		if (!this.authService.isAdmin()) {
			this.notificationItems = [{ label: 'No tienes notificaciones', disabled: true }];
			return;
		}

		this.notificationItems = this.overdueCount > 0
			? [{ label: `${this.overdueCount} préstamo(s) vencido(s)`, icon: 'pi pi-exclamation-circle', routerLink: '/loan/getall' }]
			: [{ label: 'No hay préstamos vencidos', icon: 'pi pi-check-circle', disabled: true }];
	}

	doLogout(): void {
		this.authService.logout();
		this.messageService.add({
			severity: 'info',
			summary: 'Correcto!',
			detail: 'Sesión cerrada correctamente.',
			life: 3000
		});
		this.router.navigate(['/login']);
	}
}
