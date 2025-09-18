import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Needed for *ngFor

@Component({
  selector: 'app-reservation',
  standalone: true,           // <-- Make standalone
  imports: [CommonModule],    // <-- Add CommonModule
  templateUrl: './reservation.html',
  styleUrls: ['./reservation.css']
})
export class Reservation {
  reservations = [
    { id: 1, user: 'Alice', room: '101', checkIn: '2025-09-15', checkOut: '2025-09-18', status: 'Confirmed' },
    { id: 2, user: 'Bob', room: '102', checkIn: '2025-09-20', checkOut: '2025-09-22', status: 'Pending' },
    { id: 3, user: 'Charlie', room: '103', checkIn: '2025-09-25', checkOut: '2025-09-28', status: 'Cancelled' }
  ];
}
