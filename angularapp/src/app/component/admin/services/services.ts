import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrls: ['./services.css']
})
export class ServicesComponent {
  services = [
    { title: 'Room Booking', description: 'Instant room booking and confirmation.', icon: 'fas fa-bed' },
    { title: 'Restaurant & Dining', description: 'Enjoy delicious meals at our in-house restaurant.', icon: 'fas fa-utensils' },
    { title: 'Free Wi-Fi', description: 'High-speed internet access for all guests.', icon: 'fas fa-wifi' },
    { title: 'Event Hall', description: 'Spacious hall for weddings and events.', icon: 'fas fa-building' },
    { title: '24/7 Support', description: 'Always ready to help you during your stay.', icon: 'fas fa-headset' },
    { title: 'Swimming Pool', description: 'Relax in our clean and refreshing pool.', icon: 'fas fa-swimming-pool' }
  ];

  serviceCategories = [
    { title: 'Accommodation', image: 'assets/services/accommodation.jpg' },
    { title: 'Food & Dining', image: 'assets/services/dining.jpg' },
    { title: 'Events & Meetings', image: 'assets/services/events.jpg' },
    { title: 'Leisure & Wellness', image: 'assets/services/leisure.jpg' }
  ];
}
