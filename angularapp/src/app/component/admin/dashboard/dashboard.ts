import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class AdminDashboard implements OnInit {
  // Dashboard statistics
  totalUsers: number = 0;
  totalHotels: number = 0;
  totalReservations: number = 0;
  totalRevenue: number = 0;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    // Simulate loading dashboard data
    // In a real application, these would come from API calls
    this.totalUsers = 156;
    this.totalHotels = 24;
    this.totalReservations = 89;
    this.totalRevenue = 125000;
  }

  // Quick action methods
  addNewUser(): void {
    this.router.navigate(['/admin/users']);
    // You could also open a modal or form here
  }

  addNewHotel(): void {
    this.router.navigate(['/admin/hotels']);
    // You could also open a modal or form here
  }

  viewReports(): void {
    this.router.navigate(['/admin/analytics']);
  }

  systemSettings(): void {
    alert('System settings functionality will be implemented soon!');
  }
}
