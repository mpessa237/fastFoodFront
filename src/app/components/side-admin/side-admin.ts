import { Component } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-side-admin',
  imports: [],
  templateUrl: './side-admin.html',
  styleUrl: './side-admin.css',
})
export class SideAdmin {
  constructor(private authService: AuthService, private router: Router) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

}
