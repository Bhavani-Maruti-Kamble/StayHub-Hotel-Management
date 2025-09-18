package com.example.stayhub.controller;

import com.example.stayhub.model.Room;
import com.example.stayhub.service.RoomService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rooms")
public class RoomController {

    private final RoomService roomService;

    public RoomController(RoomService roomService) {
        this.roomService = roomService;
    }

    // ✅ Get all rooms
    @GetMapping
    public List<Room> getAllRooms() {
        return roomService.getAllRooms();
    }

    // ✅ Get room by ID
    @GetMapping("/{id}")
    public Room getRoomById(@PathVariable Long id) {
        return roomService.getRoomById(id)
                .orElseThrow(() -> new RuntimeException("Room not found with id: " + id));
    }

    // ✅ Create new room
    @PostMapping
    public Room createRoom(@RequestBody Room room) {
        return roomService.saveRoom(room);
    }

    // ✅ Update room
    @PutMapping("/{id}")
    public Room updateRoom(@PathVariable Long id, @RequestBody Room roomDetails) {
        Room room = roomService.getRoomById(id)
                .orElseThrow(() -> new RuntimeException("Room not found with id: " + id));

        room.setRoomNumber(roomDetails.getRoomNumber());
        room.setRoomType(roomDetails.getRoomType());
        room.setPricePerNight(roomDetails.getPricePerNight());
        room.setAvailable(roomDetails.getAvailable());
        room.setHotel(roomDetails.getHotel());

        return roomService.saveRoom(room);
    }

    // ✅ Delete room
    @DeleteMapping("/{id}")
    public String deleteRoom(@PathVariable Long id) {
        roomService.deleteRoom(id);
        return "Room deleted successfully with id: " + id;
    }

    // ✅ Get available rooms in a hotel
    @GetMapping("/hotel/{hotelId}/available")
    public List<Room> getAvailableRooms(@PathVariable Long hotelId) {
        return roomService.getAvailableRooms(hotelId);
    }
}
