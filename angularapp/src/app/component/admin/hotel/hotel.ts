import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

export interface Hotel {
  hotelId?: number;
  name: string;
  location: string;
  description: string;
  pricePerNight: number;
}

@Component({
  selector: 'app-hotel',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './hotel.html',
  styleUrls: ['./hotel.css']
})
export class HotelComponent implements OnInit {
  hotels: Hotel[] = [
    {
      hotelId: 1,
      name: 'Grand Palace Hotel',
      location: 'Mumbai, Maharashtra',
      description: 'Luxury hotel with world-class amenities and stunning city views.',
      pricePerNight: 8500
    },
    {
      hotelId: 2,
      name: 'Beach Resort Goa',
      location: 'Goa',
      description: 'Beachfront resort with private beach access and water sports.',
      pricePerNight: 12000
    },
    {
      hotelId: 3,
      name: 'Business Hotel Delhi',
      location: 'New Delhi',
      description: 'Modern business hotel in the heart of the capital city.',
      pricePerNight: 6500
    },
    {
      hotelId: 4,
      name: 'Heritage Palace Jaipur',
      location: 'Jaipur, Rajasthan',
      description: 'Royal heritage hotel with traditional architecture and modern comforts.',
      pricePerNight: 9500
    }
  ];

  filteredHotels: Hotel[] = [];
  searchTerm: string = '';
  showForm: boolean = false;
  isEditMode: boolean = false;
  editHotelId: number | null = null;
  errorMessage: string = '';
  hotelForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.hotelForm = this.fb.group({
      name: ['', Validators.required],
      location: ['', Validators.required],
      description: ['', Validators.required],
      pricePerNight: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit() {
    this.filteredHotels = [...this.hotels];
  }

  // Search functionality
  onSearchChange(): void {
    if (!this.searchTerm.trim()) {
      this.filteredHotels = [...this.hotels];
    } else {
      this.filteredHotels = this.hotels.filter(hotel =>
        hotel.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        hotel.location.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        hotel.description.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  // Form management
  showAddHotelForm(): void {
    this.showForm = true;
    this.isEditMode = false;
    this.editHotelId = null;
    this.hotelForm.reset();
  }

  submitHotel() {
    if (this.hotelForm.invalid) return;

    const hotelData = this.hotelForm.value;

    if (this.isEditMode && this.editHotelId) {
      // Update existing hotel
      const hotelIndex = this.hotels.findIndex(h => h.hotelId === this.editHotelId);
      if (hotelIndex !== -1) {
        this.hotels[hotelIndex] = {
          ...this.hotels[hotelIndex],
          name: hotelData.name,
          location: hotelData.location,
          description: hotelData.description,
          pricePerNight: hotelData.pricePerNight
        };
        alert('Hotel updated successfully!');
      }
    } else {
      // Add new hotel
      const newHotel: Hotel = {
        hotelId: Math.max(...this.hotels.map(h => h.hotelId || 0)) + 1,
        name: hotelData.name,
        location: hotelData.location,
        description: hotelData.description,
        pricePerNight: hotelData.pricePerNight
      };
      this.hotels.push(newHotel);
      alert('Hotel added successfully!');
    }

    this.cancelEdit();
    this.onSearchChange(); // Refresh filtered list
  }

  editHotel(hotel: Hotel) {
    this.showForm = true;
    this.isEditMode = true;
    this.editHotelId = hotel.hotelId || null;
    this.hotelForm.patchValue({
      name: hotel.name,
      location: hotel.location,
      description: hotel.description,
      pricePerNight: hotel.pricePerNight
    });
  }

  deleteHotel(id?: number) {
    if (!id) return;
    if (confirm('Are you sure you want to delete this hotel?')) {
      this.hotels = this.hotels.filter(h => h.hotelId !== id);
      this.onSearchChange(); // Refresh filtered list
      alert('Hotel deleted successfully!');
    }
  }

  cancelEdit() {
    this.showForm = false;
    this.isEditMode = false;
    this.editHotelId = null;
    this.hotelForm.reset();
  }

  getHotelImage(hotelId?: number): string {
    // Map hotel IDs to available images from src/image folder
    const imageMap: { [key: number]: string } = {
      1: 'assets/image/index page 0.jpg',      // Grand Palace Hotel
      2: 'assets/image/goa 1.jpeg',            // Beach Resort Goa
      3: 'assets/image/bnglr 1.jpg',           // Business Hotel Delhi
      4: 'assets/image/index page 1.jpg',      // Heritage Palace Jaipur
      5: 'assets/image/goa 2.jpeg',            // Additional hotel
      6: 'assets/image/bnglr 2.jpg',           // Additional hotel
      7: 'assets/image/index page2.jpg',       // Additional hotel
      8: 'assets/image/goa 3.jpg',             // Additional hotel
    };

    // Return mapped image or default
    return imageMap[hotelId || 1] || 'assets/image/bg2.jpg';
  }
}
