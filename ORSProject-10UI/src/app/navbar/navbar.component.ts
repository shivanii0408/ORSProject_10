
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {

  constructor(private router: Router) {}

  isLogin(): boolean {
    return localStorage.getItem('token') != null;
  }

  forward(): void {
    this.router.navigate(['/userlist']);
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('loginId');
    localStorage.removeItem('role');
    localStorage.removeItem('fname');
    localStorage.removeItem('lname');
    localStorage.removeItem('userId');

    this.router.navigate(['/login']);
  }
}
