import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { MenuService } from '../../services/menu-service';
import { MenuResponse } from '../../models/menuResponse';
import { CommonModule } from '@angular/common';
import { Page } from '../../models/pages';
import { ImageService } from '../../services/image-service';

@Component({
  selector: 'app-menu',
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu implements OnInit{
  menus: MenuResponse[] = [];
  isLoading: boolean = true;
  error: string | null = null;
  defaultImage = 'assets/images/default-menu.jpg';


    @ViewChild('noMenus', { static: true }) noMenus!: TemplateRef<any>;


  constructor(private menuService: MenuService,private imageService:ImageService) {}

  ngOnInit(): void {
    this.loadMenus();
  }

  loadMenus(): void {
    this.isLoading = true;
    this.error = null;
    this.menuService.getAllMenus().subscribe({
      next: (response: Page<MenuResponse>) => {
        this.menus = response.content.filter((menu: MenuResponse) => menu.disponible);
        this.isLoading = false;
      },
      error: (error) => {
        if (error.status === 401 || error.status === 403) {
          this.error = 'Votre session a expiré. Veuillez vous reconnecter.';
        } else {
          this.error = 'Impossible de charger les menus.';
        }
        this.isLoading = false;
      }
    });
  }

    getImageUrl(fileName: string | undefined): string {
  return fileName ? this.imageService.getImageUrl(fileName) : this.defaultImage;
}

  handleImageError(event: Event): void {
    (event.target as HTMLImageElement).src = this.defaultImage;
  }

}
