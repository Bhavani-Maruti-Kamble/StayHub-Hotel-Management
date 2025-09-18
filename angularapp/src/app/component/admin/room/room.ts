import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-room',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './room.html',
  styleUrls: ['./room.css']
})
export class Room {

  rooms = [
    {
      roomId: 1,
      roomNumber: '101',
      roomType: 'Deluxe',
      pricePerNight: 2500,
      available: true,
      hotelName: 'Grand Palace Hotel'
    },
    {
      roomId: 2,
      roomNumber: '202',
      roomType: 'Suite',
      pricePerNight: 4000,
      available: false,
      hotelName: 'Eiffel Grand Hotel'
    },
    {
      roomId: 3,
      roomNumber: '303',
      roomType: 'Executive',
      pricePerNight: 3000,
      available: true,
      hotelName: 'Seaside Retreat'
    }
  ];

}
