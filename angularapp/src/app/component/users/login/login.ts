import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class UserLoginComponent {
  email: string = '';
  password: string = '';
  errorMsg: string = '';
name: any;
phone: any;
confirmPassword: any;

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
      alert('Login successful! Welcome to User Dashboard');
      this.router.navigate(['/user/dashboard']); // navigate to user dashboard
    } else {
      // This should never happen due to validation above
      this.errorMsg = 'Please enter both email and password.';
    }
  }

  onForgotPassword(): void {
    alert('Forgot password functionality will be implemented soon!');
  }
}
