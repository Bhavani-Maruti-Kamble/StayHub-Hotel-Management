package com.example.stayhub.repository;

 

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.stayhub.model.Room;

 

public interface RoomRepository extends JpaRepository<Room, Long> {
  // Find available rooms in a specific hotel
    @Query("SELECT r FROM Room r WHERE r.hotel.hotelId = :hotelId AND r.available = true")
    List<Room> findAvailableRoomsByHotel(@Param("hotelId") Long hotelId);

    // Find all rooms of a given type (e.g. 'Deluxe')
    @Query("SELECT r FROM Room r WHERE r.roomType = :type")
  List<Room> findByRoomType(@Param("type") String type);

}

