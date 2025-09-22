import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Needed for ngModel

@Component({
  selector: 'app-user-payment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, FormsModule],
  templateUrl: './user-payment.html',
  styleUrls: ['./user-payment.css']
})
export class  UserPayment  implements OnInit {
  paymentForm: FormGroup;
  processing = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  paymentMethods = [
    { name: 'Credit/Debit Card', value: 'card', icon: 'assets/icons/card.svg' },
    { name: 'Google Pay', value: 'gpay', icon: 'assets/icons/gpay.svg' },
    { name: 'PhonePe', value: 'phonepe', icon: 'assets/icons/phonepe.svg' },
    { name: 'Paytm', value: 'paytm', icon: 'assets/icons/paytm.svg' }
  ];
  selectedPaymentMethod = 'card';

  // Mock booking summary
  booking = {
    id: 'BK-2025-001',
    hotelName: 'RoomWise Grand',
    roomType: 'Deluxe King',
    checkIn: '2025-10-01',
    checkOut: '2025-10-04',
    nights: 3,
    pricePerNight: 3500,
    taxesPercent: 12
  };

  constructor(private fb: FormBuilder) {
    this.paymentForm = this.fb.group({
      cardHolder: ['', [Validators.required, Validators.minLength(2)]],
      cardNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{13,19}$/)]],
      expiry: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/?([0-9]{2}|[0-9]{4})$/)]],
      cvv: ['', [Validators.required, Validators.pattern(/^[0-9]{3,4}$/)]],
      saveCard: [false],
      billingSameAsGuest: [true]
    });
  }

  ngOnInit(): void {}

  get subtotal() { return this.booking.nights * this.booking.pricePerNight; }
  get taxes() { return Math.round((this.subtotal * this.booking.taxesPercent) / 100); }
  get total() { return this.subtotal + this.taxes; }

  // Card Payment
  processPayment(): void {
    this.successMessage = null;
    this.errorMessage = null;

    if (this.paymentForm.invalid) {
      this.paymentForm.markAllAsTouched();
      return;
    }

    this.processing = true;

    setTimeout(() => {
      this.processing = false;
      const cardNumber: string = this.paymentForm.value.cardNumber;
      const lastDigit = parseInt(cardNumber[cardNumber.length - 1] || '0', 10);
      if (!isNaN(lastDigit) && lastDigit % 2 === 0) {
        this.successMessage = `Payment successful! Booking ${this.booking.id} is confirmed.`;
      } else {
        this.errorMessage = 'Payment failed — card declined (mock).';
      }
    }, 1300);
  }

  // Wallet Payments
  processOtherPayment() {
    this.processing = true;
    this.successMessage = '';
    this.errorMessage = '';

    setTimeout(() => {
      this.processing = false;
      this.successMessage = `Payment via ${this.selectedPaymentMethod} completed successfully! Booking ${this.booking.id} is confirmed.`;
    }, 1500);
  }

  // Form field error messages
  getFieldError(fieldName: string) {
    const field = this.paymentForm.get(fieldName);
    if (!field || !field.touched || field.valid) return null;

    const errors = field.errors;
    if (!errors) return null;

    if (errors['required']) return 'This field is required';
    if (errors['pattern']) {
      if (fieldName === 'cardNumber') return 'Enter a valid numeric card number (13-19 digits)';
      if (fieldName === 'expiry') return 'Expiry must be MM/YY or MM/YYYY';
      if (fieldName === 'cvv') return 'CVV must be 3 or 4 digits';
    }
    if (errors['minlength']) return `Minimum ${errors['minlength'].requiredLength} characters required`;

    return 'Invalid field';
  }
}
