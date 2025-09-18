package com.example.stayhub.controller;

import com.example.stayhub.model.Review;
import com.example.stayhub.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "*") // allow frontend calls
public class ReviewController {

    @Autowired
    private ReviewRepository reviewRepository;

    // ✅ Add new review
    @PostMapping
    public Review addReview(@RequestBody Review review) {
        review.setCreatedAt(LocalDateTime.now()); // auto set created time
        return reviewRepository.save(review);
    }

    // ✅ Get all reviews
    @GetMapping
    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    // ✅ Get reviews by hotel
    @GetMapping("/hotel/{hotelId}")
    public List<Review> getReviewsByHotel(@PathVariable Long hotelId) {
        return reviewRepository.findByHotelId(hotelId);
    }

    // ✅ Get single review by id
    @GetMapping("/{id}")
    public Review getReviewById(@PathVariable Long id) {
        return reviewRepository.findById(id).orElse(null);
    }

    // ✅ Delete review by id
    @DeleteMapping("/{id}")
    public String deleteReview(@PathVariable Long id) {
        if (reviewRepository.existsById(id)) {
            reviewRepository.deleteById(id);
            return "Review deleted successfully.";
        }
        return "Review not found.";
    }
}
