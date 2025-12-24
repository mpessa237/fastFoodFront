import { Component, OnInit } from '@angular/core';
import { MenuResponse } from '../../models/menuResponse';
import { Categorie } from '../../models/categorie.enum';
import { MenuService } from '../../services/menu-service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Page } from '../../models/pages';

@Component({
  selector: 'app-menu-list',
  imports: [CommonModule,RouterModule],
  templateUrl: './menu-list.html',
  styleUrl: './menu-list.css',
})
export class MenuList implements OnInit{

   menus: MenuResponse[] = [];
  currentPage: number = 0;
  totalPages: number = 0;
  pageSize: number = 10;
  isLoading: boolean = true;  // Déclaration de isLoading
  error: string | null = null;  // Déclaration de error

  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
    this.loadMenus();
  }

  loadMenus(page: number = 0): void {
    this.isLoading = true;
    this.error = null;
    this.menuService.getAllMenus(page, this.pageSize).subscribe({
      next: (response: Page<MenuResponse>) => {
        this.menus = response.content;
        this.currentPage = response.number;
        this.totalPages = response.totalPages;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur:', error);
        this.error = 'Impossible de charger les menus.';
        this.isLoading = false;
      }
    });
  }

  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.loadMenus(page);
    }
  }

  get pages(): number[] {
    return Array(this.totalPages).fill(0).map((x, i) => i);
  }

}
