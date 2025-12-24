import { Component, OnInit } from '@angular/core';
import { MenuRequest } from '../../models/menuRequest';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MenuService } from '../../services/menu-service';
import { Router, RouterModule } from '@angular/router';
import { Categorie } from '../../models/categorie.enum';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu-form',
  imports: [CommonModule,ReactiveFormsModule,RouterModule],
  templateUrl: './menu-form.html',
  styleUrl: './menu-form.css',
})
export class MenuForm implements OnInit{
  menuForm: FormGroup;
  categories = Object.values(Categorie);
  selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;
  isSubmitting = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private menuService: MenuService,
    private router: Router
  ) {
    this.menuForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      prix: ['', [Validators.required, Validators.min(0)]],
      categorie: ['', Validators.required],
      disponible: [true]
    });
  }

  ngOnInit(): void {}

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];

      // Aperçu de l'image
      const reader = new FileReader();
      reader.onload = (e) => {
        this.previewUrl = reader.result;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  onSubmit(): void {
    if (this.menuForm.invalid) {
      this.menuForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.successMessage = null;
    this.errorMessage = null;

    const formData = new FormData();
    const menuRequest: MenuRequest = this.menuForm.value;

    // Ajouter les données du menu
    formData.append('menuRequest', new Blob([JSON.stringify(menuRequest)], { type: 'application/json' }));

    // Ajouter l'image si elle existe
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.menuService.createMenu(formData).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.successMessage = 'Menu créé avec succès !';
        setTimeout(() => {
          this.router.navigate(['/admin/menus']);
        }, 2000);
      },
      error: (error) => {
        this.isSubmitting = false;
        this.errorMessage = error.error?.message || 'Une erreur est survenue lors de la création du menu.';
        console.error('Erreur:', error);
      }
    });
  }

}
