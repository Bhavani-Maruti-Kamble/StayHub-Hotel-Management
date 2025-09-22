// hotel.model.ts
import { Room } from './room.model';
import { Review } from './review.model';

export interface Hotel {
  hotelId?: number;        // optional if not required when creating a new hotel
  name: string;
  location: string;
  description: string;
  contactNumber: string;
  rooms?: Room[];          // optional array of Room
  reviews?: Review[];      // optional array of Review
}
