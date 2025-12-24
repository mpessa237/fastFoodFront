import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth-service';
import { LoginRequest } from '../../models/loginRequest';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  loginForm = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8)
    ])
  });

  showPassword: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
  if (this.loginForm.valid) {
    const loginRequest: LoginRequest = {
      email: this.loginForm.value.email!,
      password: this.loginForm.value.password!
    };

    console.log('Données envoyées :', loginRequest); // Log des données

    this.authService.login(loginRequest).subscribe({
      next: (response) => {
        this.authService.saveTokens(response);
        this.successMessage = 'Connexion réussie ! Redirection en cours...';

        setTimeout(() => {
          if (response.roles.includes('ADMIN')) { // Vérifie le rôle ADMIN
            this.router.navigate(['/admin/dashboard']);
          } else if (response.roles.includes('CLIENT')) { // Vérifie le rôle CLIENT
            this.router.navigate(['/client/menus']);
          }
        }, 1500);
      },
      error: (error) => {
        console.error('Erreur complète :', error); // Log de l'erreur complète
        this.errorMessage = error.error?.message || 'Email ou mot de passe incorrect.';
      }
    });
  }
}


}
