package com.example.stayhub.service;

import org.springframework.stereotype.Service;

import com.example.stayhub.model.Room;
import com.example.stayhub.repository.RoomRepository;

import java.util.List;
import java.util.Optional;

@Service
public class RoomService {

    private final RoomRepository roomRepository;

    // Constructor Injection (Recommended)
    public RoomService(RoomRepository roomRepository) {
        this.roomRepository = roomRepository;
    }

    // Get all rooms
    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    //  Get room by ID
    public Optional<Room> getRoomById(Long id) {
        return roomRepository.findById(id);
    }

    // Save or update room
    public Room saveRoom(Room room) {
        return roomRepository.save(room);
    }

    //  Delete room by ID
    public void deleteRoom(Long id) {
        roomRepository.deleteById(id);
    }

   // Get available rooms in a hotel
public List<Room> getAvailableRooms(Long hotelId) {
    return roomRepository.findAvailableRoomsByHotel(hotelId);
}

}
