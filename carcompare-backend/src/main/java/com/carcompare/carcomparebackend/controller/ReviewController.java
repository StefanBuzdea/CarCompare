package com.carcompare.carcomparebackend.controller;

import com.carcompare.carcomparebackend.model.Review;
import com.carcompare.carcomparebackend.repository.ReviewRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    @Autowired
    private ReviewRepository reviewRepository;

    @GetMapping("/by-car/{carId}")
    public List<Review> getReviewsByCarId(@PathVariable int carId) {
        return reviewRepository.findByCarId(carId);
    }

    @PostMapping("/add")
    public String addReview(@RequestBody Review review, HttpSession session) {
        Object username = session.getAttribute("username");
        Object userId = session.getAttribute("userId");

        if (username == null || userId == null) {
            return "Not authenticated";
        }

        review.setUsername(username.toString());
        review.setUserId((int) userId);
        reviewRepository.save(review);
        return "Review added successfully";
    }
}
