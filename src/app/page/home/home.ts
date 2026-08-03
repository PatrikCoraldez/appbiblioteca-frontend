import { Component, inject, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CardModule } from 'primeng/card';
import { OptionMenuService } from '../../observable/option-menu/option-menu.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, CardModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  private  readonly optionMenuService = inject(OptionMenuService);
  private readonly authService = inject(AuthService);

  private readonly adminCards = [
    { title: 'Catálogo de libros', description: 'Consulta y registra los libros disponibles.', route: '/book/getall', icon: 'pi-book' },
    { title: 'Autores', description: 'Consulta y registra los autores del catálogo.', route: '/author/getall', icon: 'pi-users' },
    { title: 'Préstamos', description: 'Registra préstamos por DNI y controla las devoluciones.', route: '/loan/insert', icon: 'pi-send' },
    { title: 'Lectores', description: 'Consulta a los lectores registrados y sus préstamos activos.', route: '/member/getall', icon: 'pi-users' },
    { title: 'Sugerencias', description: 'Da seguimiento a las sugerencias de adquisición de libros.', route: '/booksuggestion/getall', icon: 'pi-bookmark' },
    { title: 'Reportes', description: 'Da seguimiento a los reportes sobre libros o préstamos.', route: '/report/getall', icon: 'pi-exclamation-triangle' }
  ];

  private readonly studentCards = [
    { title: 'Catálogo de libros', description: 'Explora los libros disponibles en la biblioteca.', route: '/book/getall', icon: 'pi-book' },
    { title: 'Sugerir un libro', description: 'Propón un libro que la biblioteca aún no tiene.', route: '/booksuggestion/insert', icon: 'pi-bookmark' },
    { title: 'Seguimiento de sugerencias', description: 'Revisa el estado de las sugerencias registradas.', route: '/booksuggestion/getall', icon: 'pi-list' },
    { title: 'Reportar un problema', description: 'Reporta un libro dañado, perdido o algún incidente.', route: '/report/insert', icon: 'pi-exclamation-triangle' },
    { title: 'Seguimiento de reportes', description: 'Revisa el estado de los reportes registrados.', route: '/report/getall', icon: 'pi-list' }
  ];

  get cards() {
    return this.authService.isAdmin() ? this.adminCards : this.studentCards;
  }

  get welcomeText(): string {
    return this.authService.isAdmin()
      ? 'Selecciona un módulo para empezar a trabajar.'
      : 'Explora el catálogo, sugiere libros y da seguimiento a tus reportes.';
  }

  ngOnInit(): void {
    this.optionMenuService.setOption('');
  }
}
