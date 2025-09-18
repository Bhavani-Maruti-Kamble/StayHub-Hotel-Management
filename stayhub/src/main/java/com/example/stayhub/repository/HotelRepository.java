package com.example.stayhub.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.stayhub.model.Hotel;

@Repository
public interface HotelRepository extends JpaRepository<Hotel, Long> {
    
   // Find hotels by location
    @Query("SELECT h FROM Hotel h WHERE h.location = :location")
    List<Hotel> findByLocation(@Param("location") String location);

    // Find all hotels having more than X rooms
    @Query("SELECT h FROM Hotel h WHERE SIZE(h.rooms) > :count")
    List<Hotel> findHotelsWithMoreRooms(@Param("count") int count);
}


