import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // <-- Required for ngModel

@Component({
  selector: 'app-payment',
  standalone: true,          // Make this a standalone component
  imports: [FormsModule],    // <-- Import FormsModule here
  templateUrl: './payment.html',
  styleUrls: ['./payment.css']
})
export class Payment {
  cardNumber: string = '';
  cardName: string = '';
  expiryDate: string = '';
  cvv: string = '';

  submitPayment() {
    if (this.cardNumber && this.cardName && this.expiryDate && this.cvv) {
      alert('Payment successful!');
    } else {
      alert('Please fill all fields.');
    }
  }
}
