import { Component } from '@angular/core';
import { CurrencyPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],   // ✅ Add this
  templateUrl: './payment.html',
  styleUrls: ['./payment.css']
})
export class Payment {
 payments = [
  { id: 1, amount: 2500, status: 'Paid', user: { name: 'Alice' } },
  { id: 2, amount: 1800, status: 'Pending', user: { name: 'Bob' } }
];

}
