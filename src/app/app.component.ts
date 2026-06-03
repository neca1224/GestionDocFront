import { Component, HostListener, OnInit, ViewChild } from '@angular/core';
import { AuthService } from './service/auth/auth.service';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'SIGDE';
  showSidebar = true;

  constructor(
    private authService: AuthService,
  ) {
  }

  ngOnInit() { }

  // Función para determinar si mostrar la barra lateral basado en la ruta
  shouldShowSidebar(): boolean {
    const currentRoute = window.location.pathname;
    if (currentRoute === '/sigde/login' || !this.authService.isLogin()) {
      return false;
    } 
    return true;
  }

}
