package com.example.stayhub.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.stayhub.model.Review;
import com.example.stayhub.repository.ReviewRepository;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;

    // Constructor Injection
    public ReviewService(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }

    // ✅ Get all reviews
    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    // ✅ Get review by ID
    public Optional<Review> getReviewById(Long id) {
        return reviewRepository.findById(id);
    }

    // ✅ Save or update review
    public Review saveReview(Review review) {
        return reviewRepository.save(review);
    }

    // ✅ Delete review
    public void deleteReview(Long id) {
        reviewRepository.deleteById(id);
    }

    // ✅ Get all reviews for a hotel
    public List<Review> getReviewsByHotel(Long hotelId) {
        return reviewRepository.findByHotelId(hotelId);
    }

  // ✅ Calculate average rating for a hotel
public double getAverageRatingForHotel(Long hotelId) {
    Double avg = reviewRepository.findAverageRatingByHotel(hotelId);
    return avg != null ? avg : 0.0;
}

}