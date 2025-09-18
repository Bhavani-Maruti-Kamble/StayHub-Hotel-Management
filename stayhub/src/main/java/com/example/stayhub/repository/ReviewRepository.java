package com.example.stayhub.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.stayhub.model.Review;

 

public interface ReviewRepository extends JpaRepository<Review, Long> {
       // Find reviews by hotel
    @Query("SELECT r FROM Review r WHERE r.hotel.hotelId = :hotelId")
    List<Review> findByHotelId(@Param("hotelId") Long hotelId);

    // Get average rating of a hotel
    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.hotel.hotelId = :hotelId")
    Double findAverageRatingByHotel(@Param("hotelId") Long hotelId);
}

