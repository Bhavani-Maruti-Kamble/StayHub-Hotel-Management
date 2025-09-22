import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class AdminDashboard implements OnInit {
  totalUsers = 0;
  totalHotels = 0;
  totalReservations = 0;
  totalRevenue = 0;

  // Admin profile info
  adminName = 'Admin';
  adminEmail = 'admin@stayhub.com';
  adminAvatar: string | null = null;
  
  // Dropdown and sections
  showDropdown = false;
  activeSection: 'profile' | 'settings' | null = null;

  // Editable temp variables
  tempName = '';
  tempEmail = '';
  darkMode = false;
  notifications = true;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    this.totalUsers = 156;
    this.totalHotels = 24;
    this.totalReservations = 89;
    this.totalRevenue = 125000;

    const storedAvatar = localStorage.getItem('adminAvatar');
    if (storedAvatar) this.adminAvatar = storedAvatar;
  }

  addNewUser() { this.router.navigate(['/admin/users']); }
  addNewHotel() { this.router.navigate(['/admin/hotels']); }
  viewReports() { this.router.navigate(['/admin/analytics']); }
  systemSettings() { this.router.navigate(['/admin/settings']); }

  toggleDropdown() { this.showDropdown = !this.showDropdown; }

  toggleSection(section: 'profile' | 'settings') {
    if (this.activeSection === section) {
      this.activeSection = null;
    } else {
      this.activeSection = section;
      if (section === 'profile') {
        this.tempName = this.adminName;
        this.tempEmail = this.adminEmail;
      }
    }
  }

  saveProfile() {
    this.adminName = this.tempName;
    this.adminEmail = this.tempEmail;
    this.activeSection = null;
  }

  saveSettings() {
    alert('Settings saved!');
    this.activeSection = null;
  }

  editProfile() { this.toggleSection('profile'); }

  logout() {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminAvatar');
    this.router.navigate(['/admin/login']);
  }

  get adminInitial(): string {
    return this.adminName ? this.adminName.charAt(0).toUpperCase() : 'A';
  }

  // Close dropdown when clicking outside
@HostListener('document:click', ['$event'])
clickOutside(event: Event) {
  const target = event.target as HTMLElement;
  if (!target.closest('.admin-account')) {
    this.showDropdown = false;
    this.activeSection = null;
  }
}

}
