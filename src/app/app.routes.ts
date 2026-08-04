import { Routes } from '@angular/router';
import { LoginComponent } from './page/login/login.component';
import { Home } from './page/home/home';
import { BookList } from './page/book/book-list/book-list';
import { BookInsert } from './page/book/book-insert/book-insert';
import { AuthorInsert } from './page/author/author-insert/author-insert';
import { AuthorList } from './page/author/author-list/author-list';
import { SuggestionInsert } from './page/book-suggestion/suggestion-insert/suggestion-insert';
import { SuggestionList } from './page/book-suggestion/suggestion-list/suggestion-list';
import { ReportInsert } from './page/report/report-insert/report-insert';
import { ReportList } from './page/report/report-list/report-list';
import { LoanInsert } from './page/loan/loan-insert/loan-insert';
import { LoanList } from './page/loan/loan-list/loan-list';
import { MemberList } from './page/member/member-list/member-list';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { CategoryInsert } from './page/category/category-insert/category-insert';

const ADMIN_ONLY = ['Administrador'];

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: '', component: Home, canActivate: [authGuard] },

    // Catálogo: los estudiantes solo consultan, el admin además registra libros
    { path: 'book/getall', component: BookList, canActivate: [authGuard] },
    { path: 'book/insert', component: BookInsert, canActivate: [authGuard, roleGuard(ADMIN_ONLY)] },
{ path: 'category/insert', component: CategoryInsert, canActivate: [authGuard, roleGuard(ADMIN_ONLY)] },
    // Autores: gestión exclusiva del administrador
    { path: 'author/insert', component: AuthorInsert, canActivate: [authGuard, roleGuard(ADMIN_ONLY)] },
    { path: 'author/getall', component: AuthorList, canActivate: [authGuard, roleGuard(ADMIN_ONLY)] },

    // Sugerencias y reportes: accesibles para ambos roles (los crea el estudiante, los da seguimiento el admin)
    { path: 'booksuggestion/insert', component: SuggestionInsert, canActivate: [authGuard] },
    { path: 'booksuggestion/getall', component: SuggestionList, canActivate: [authGuard] },
    { path: 'report/insert', component: ReportInsert, canActivate: [authGuard] },
    { path: 'report/getall', component: ReportList, canActivate: [authGuard] },

    // Préstamos y lectores: solo el bibliotecario/administrador
    { path: 'loan/insert', component: LoanInsert, canActivate: [authGuard, roleGuard(ADMIN_ONLY)] },
    { path: 'loan/getall', component: LoanList, canActivate: [authGuard, roleGuard(ADMIN_ONLY)] },
    { path: 'member/getall', component: MemberList, canActivate: [authGuard, roleGuard(ADMIN_ONLY)] }
];
