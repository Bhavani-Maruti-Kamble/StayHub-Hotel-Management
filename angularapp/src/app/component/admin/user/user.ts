import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

interface UserData {
  userId: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  active: boolean;
}

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './user.html',
  styleUrls: ['./user.css']
})
export class User implements OnInit {
  users: UserData[] = [
    { userId: 1, name: 'Alice Johnson', email: 'alice@example.com', phone: '9876543210', role: 'CUSTOMER', active: true },
    { userId: 2, name: 'Bob Smith', email: 'bob@example.com', phone: '9123456780', role: 'ADMIN', active: true },
    { userId: 3, name: 'Charlie Brown', email: 'charlie@example.com', phone: '9988776655', role: 'MANAGER', active: false },
    { userId: 4, name: 'Diana Prince', email: 'diana@example.com', phone: '9876543211', role: 'CUSTOMER', active: true },
    { userId: 5, name: 'Eve Wilson', email: 'eve@example.com', phone: '9123456781', role: 'CUSTOMER', active: true }
  ];

  filteredUsers: UserData[] = [];
  searchTerm: string = '';
  showForm: boolean = false;
  isEditMode: boolean = false;
  editUserId: number | null = null;
  userForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      role: ['CUSTOMER', Validators.required]
    });
  }

  ngOnInit(): void {
    this.filteredUsers = [...this.users];
  }

  // Search functionality
  onSearchChange(): void {
    if (!this.searchTerm.trim()) {
      this.filteredUsers = [...this.users];
    } else {
      this.filteredUsers = this.users.filter(user =>
        user.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.phone.includes(this.searchTerm) ||
        user.role.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  // Form management
  showAddUserForm(): void {
    this.showForm = true;
    this.isEditMode = false;
    this.editUserId = null;
    this.userForm.reset();
    this.userForm.patchValue({ role: 'CUSTOMER' });
  }

  editUser(user: UserData): void {
    this.showForm = true;
    this.isEditMode = true;
    this.editUserId = user.userId;
    this.userForm.patchValue({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role
    });
  }

  submitUser(): void {
    if (this.userForm.invalid) return;

    const formData = this.userForm.value;

    if (this.isEditMode && this.editUserId) {
      // Update existing user
      const userIndex = this.users.findIndex(u => u.userId === this.editUserId);
      if (userIndex !== -1) {
        this.users[userIndex] = {
          ...this.users[userIndex],
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          role: formData.role
        };
        alert('User updated successfully!');
      }
    } else {
      // Add new user
      const newUser: UserData = {
        userId: this.users.length > 0 ? Math.max(...this.users.map(u => u.userId)) + 1 : 1,

        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        active: true
      };
      this.users.push(newUser);
      alert('User added successfully!');
    }

    this.cancelForm();
    this.onSearchChange(); // Refresh filtered list
  }

  cancelForm(): void {
    this.showForm = false;
    this.isEditMode = false;
    this.editUserId = null;
    this.userForm.reset();
  }

  deleteUser(user: UserData): void {
    if (confirm(`Are you sure you want to delete ${user.name}?`)) {
      this.users = this.users.filter(u => u.userId !== user.userId);
      this.onSearchChange(); // Refresh filtered list
      alert('User deleted successfully!');
    }
  }

  toggleUserStatus(user: UserData): void {
    user.active = !user.active;
    const status = user.active ? 'activated' : 'deactivated';
    alert(`User ${user.name} has been ${status}!`);
  }
}
