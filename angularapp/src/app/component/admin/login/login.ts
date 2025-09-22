import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; 

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink], 
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMsg: string = '';

  constructor(private router: Router) {}

  onSubmit(): void {
    this.errorMsg = '';

    // Basic validation
    if (!this.email || !this.password) {
      this.errorMsg = 'Please enter both email and password.';
      return;
    }

    // Simple dummy credentials for testing - any email/password combination works
    if (this.email && this.password) {
      // Successful login with any credentials
      alert('Login successful! Welcome to Admin Dashboard');
      this.router.navigate(['/admin/dashboard']); // navigate to admin dashboard
    } else {
      // This should never happen due to validation above
      this.errorMsg = 'Please enter both email and password.';
    }
  }

  onForgotPassword(): void {
  this.router.navigate(['/resetpassword'], { queryParams: { from: 'admin' } });
}

}
