import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UtilisateurRequest } from '../../models/utilisateurRequest';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-register',
  standalone:true,
  imports: [CommonModule,ReactiveFormsModule,RouterModule,FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
    registerForm = new FormGroup({
    nom: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.pattern(/^[a-zA-Z\s]+$/)
    ]),
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8)
    ]),
    telephone: new FormControl('', [
      Validators.required,
      Validators.pattern(/^\+(?:[0-9] ?){6,14}[0-9]$/)
    ])
  });

  showPassword: boolean = false;
  isAdmin: boolean = false;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
  if (this.registerForm.valid) {
    const userData: UtilisateurRequest = {
      nom: this.registerForm.value.nom!,
      email: this.registerForm.value.email!,
      password: this.registerForm.value.password!,
      telephone: this.registerForm.value.telephone!
    };

    console.log('Données envoyées :', userData);

    this.authService.registerUser(userData).subscribe({
      next: (response) => {
        console.log('Réponse du serveur :', response);
        // Vérifie si la réponse est un objet avec un champ "success"
        if (response && response.success !== undefined) {
          if (response.success) {
            this.successMessage = response.message;
            setTimeout(() => this.router.navigate(['/login']), 2000);
          } else {
            this.errorMessage = response.message;
          }
        }
        // Si la réponse est une chaîne de caractères (cas actuel)
        else if (typeof response === 'string') {
          this.successMessage = response; // Affiche le message de succès
          setTimeout(() => this.router.navigate(['/login']), 2000);
        }
      },
      error: (error) => {
        console.error('Erreur complète :', error);
        this.errorMessage = error.error?.message || 'Une erreur est survenue.';
      }
    });
  }
}


}
