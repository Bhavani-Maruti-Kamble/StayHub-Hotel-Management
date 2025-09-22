// room.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Room } from '../models/room.model';

@Injectable({
  providedIn: 'root'
})
export class RoomService {

  private baseUrl = 'http://localhost:8081/api/rooms'; // Adjust to your backend URL

  constructor(private http: HttpClient) { }

  // ✅ Get all rooms
  getAllRooms(): Observable<Room[]> {
    return this.http.get<Room[]>(this.baseUrl);
  }

  // ✅ Get room by ID
  getRoomById(id: number): Observable<Room> {
    return this.http.get<Room>(`${this.baseUrl}/${id}`);
  }

  // ✅ Create new room
  createRoom(room: Room): Observable<Room> {
    return this.http.post<Room>(this.baseUrl, room);
  }

  // ✅ Update room
  updateRoom(id: number, room: Room): Observable<Room> {
    return this.http.put<Room>(`${this.baseUrl}/${id}`, room);
  }

  // ✅ Delete room
  deleteRoom(id: number): Observable<string> {
    return this.http.delete<string>(`${this.baseUrl}/${id}`);
  }

  // ✅ Get available rooms in a hotel
  getAvailableRooms(hotelId: number): Observable<Room[]> {
    return this.http.get<Room[]>(`${this.baseUrl}/hotel/${hotelId}/available`);
  }
}
