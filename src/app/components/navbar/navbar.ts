import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { MenuResponse } from '../../models/menuResponse';
import { MenuService } from '../../services/menu-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,CommonModule,RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit{

   menus: MenuResponse[] = [];

  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
    this.loadAvailableMenus();
  }

  loadAvailableMenus(): void {
    this.menuService.getAvailableMenus().subscribe({
      next: (menus) => {
        this.menus = menus;
      },
      error: (error) => {
        console.error('Erreur:', error);
      }
    });
  }
}
