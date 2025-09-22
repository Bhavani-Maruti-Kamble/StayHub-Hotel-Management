import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../services/user';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-user-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  email: string = '';
  password: string = '';
  errorMsg: string = '';
  name: any;
  phone: any;
  confirmPassword: any;

  constructor(private router: Router, private userService: UserService) {}

  onSubmit(): void {
    this.errorMsg = '';

    if (!this.email || !this.password) {
      this.errorMsg = 'Please enter both email and password.';
      return;
    }

    // ✅ Save user to backend (dummy example)
    const user: User = { name: this.name || 'Guest', email: this.email, phone: this.phone || '', role: 'CUSTOMER' };
    this.userService.createUser(user).subscribe({
      next: (res) => {
        // Save logged-in user in localStorage
        localStorage.setItem('loggedInUser', JSON.stringify(res));
        // Navigate to hotel-details
        this.router.navigate(['/hotel-details']);
      },
      error: (err) => {
        console.error(err);
        this.errorMsg = 'Login failed. Please try again.';
      }
    });
  }

  onForgotPassword(): void {
    this.router.navigate(['/resetpassword'], { queryParams: { from: 'user' } });
  }
}
