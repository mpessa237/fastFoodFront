import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { SideAdmin } from "../side-admin/side-admin";
import { Chart, registerables } from 'chart.js';
import { NavbarAdmin } from "../navbar-admin/navbar-admin";

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, RouterModule, SideAdmin, NavbarAdmin],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit{
  constructor(private authService: AuthService) {
    Chart.register(...registerables);
  }

  ngOnInit(): void {
    this.initCharts();
  }

  initCharts(): void {
    // Initialisation des graphiques (avec données fictives)
    const revenueCtx = document.getElementById('revenueChart') as HTMLCanvasElement;
    new Chart(revenueCtx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
        datasets: [{
          label: 'Revenus (XAF)',
          data: [120000, 190000, 150000, 200000, 250000, 300000],
          borderColor: 'rgb(231, 76, 60)',
          backgroundColor: 'rgba(231, 76, 60, 0.1)',
          tension: 0.4
        }]
      },
      options: { responsive: true }
    });

    const ordersCtx = document.getElementById('ordersChart') as HTMLCanvasElement;
    new Chart(ordersCtx, {
      type: 'doughnut',
      data: {
        labels: ['En attente', 'En cours', 'Livrées', 'Annulées'],
        datasets: [{
          data: [15, 30, 200, 10],
          backgroundColor: ['rgb(255, 99, 132)', 'rgb(54, 162, 235)', 'rgb(75, 192, 192)', 'rgb(201, 203, 207)']
        }]
      },
      options: { responsive: true }
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
