import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-reservation',
  standalone: true,
  templateUrl: './reservation.html',
  styleUrls: ['./reservation.css'],
 imports: [CommonModule, FormsModule] // required for ngModel
})
export class Reservation {
  customerName = '';
  email = '';
  phone = '';
  checkInDate = '';
  checkOutDate = '';
  roomType = '';

roomTypes: string[] = ['Single', 'Double', 'Suite', 'Deluxe'];


  submitReservation() {
    if (
      this.customerName &&
      this.email &&
      this.phone &&
      this.checkInDate &&
      this.checkOutDate &&
      this.roomType
    ) {
      alert(`Reservation successful for ${this.customerName}!`);
    } else {
      alert('Please fill all fields.');
    }
  }
}
