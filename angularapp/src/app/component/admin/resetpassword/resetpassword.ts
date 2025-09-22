import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './resetpassword.html',
  styleUrls: ['./resetpassword.css']
})
export class ResetPasswordComponent {
  resetData = {
    email: '',
    newPassword: '',
    confirmPassword: ''
  };

  successMessage: string = '';
  from: string = 'admin';  

  showNewPassword: boolean = false;       // toggle for New Password
  showConfirmPassword: boolean = false;   // toggle for Confirm Password

  focusedNewPassword: boolean = false;    // show eye on focus or typing
  focusedConfirmPassword: boolean = false;

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['from']) {
        this.from = params['from'];
      }
    });
  }

  passwordsMatch(): boolean {
    return this.resetData.newPassword === this.resetData.confirmPassword;
  }

  isStrongPassword(password: string): boolean {
    const strongRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return strongRegex.test(password);
  }

  toggleNewPasswordVisibility(): void {
    this.showNewPassword = !this.showNewPassword;
  }

  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onNewPasswordFocus() {
    this.focusedNewPassword = true;
  }

  onNewPasswordBlur() {
    if (!this.resetData.newPassword) this.focusedNewPassword = false;
  }

  onConfirmPasswordFocus() {
    this.focusedConfirmPassword = true;
  }

  onConfirmPasswordBlur() {
    if (!this.resetData.confirmPassword) this.focusedConfirmPassword = false;
  }

  // 👇 New getters to decide when to show the eye icon
  get showEyeNewPassword(): boolean {
    return this.focusedNewPassword || !!this.resetData.newPassword;
  }

  get showEyeConfirmPassword(): boolean {
    return this.focusedConfirmPassword || !!this.resetData.confirmPassword;
  }

  onSubmit() {
    if (
      this.resetData.email &&
      this.isStrongPassword(this.resetData.newPassword) &&
      this.passwordsMatch()
    ) {
      console.log('Reset data:', this.resetData);

      alert('Password reset successful!');

      if (this.from === 'user') {
        this.router.navigate(['/users/login']);
      } else {
        this.router.navigate(['/admin/login']);
      }
    } else {
      alert(
        'Please fill all fields correctly.\nPassword must be at least 8 characters long and include uppercase, lowercase, number, and special character.'
      );
    }
  }
}
