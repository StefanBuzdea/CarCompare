package com.carcompare.carcomparebackend.controller;

import com.carcompare.carcomparebackend.model.Review;
import com.carcompare.carcomparebackend.model.ReviewVote;
import com.carcompare.carcomparebackend.repository.ReviewRepository;
import com.carcompare.carcomparebackend.repository.ReviewVoteRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private ReviewVoteRepository voteRepository;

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

    @PostMapping("/vote")
    public String voteReview(@RequestParam int reviewId, @RequestParam String voteType, HttpSession session) {
        Object userIdObj = session.getAttribute("userId");

        if (userIdObj == null) {
            return "Not authenticated";
        }

        int userId = (int) userIdObj;

        // Verificăm dacă userul a votat deja
        ReviewVote existingVote = voteRepository.findByUserIdAndReviewId(userId, reviewId);

        if (existingVote != null) {
            return "You already voted";
        }

        // Salvăm votul
        ReviewVote vote = new ReviewVote();
        vote.setUserId(userId);
        vote.setReviewId(reviewId);
        vote.setVoteType(voteType);
        voteRepository.save(vote);

        // Incrementăm votul în review
        Review review = reviewRepository.findById(reviewId).orElse(null);
        if (review != null) {
            if (voteType.equals("upvote")) {
                review.setUpvotes(review.getUpvotes() + 1);
            } else {
                review.setDownvotes(review.getDownvotes() + 1);
            }
            reviewRepository.save(review);
        }

        return "Vote registered";
    }

    @GetMapping("/user-votes")
    public List<ReviewVote> getUserVotes(HttpSession session) {
        Object userIdObj = session.getAttribute("userId");

        if (userIdObj == null) {
            return List.of(); // întoarce listă goală dacă nu e logat
        }

        int userId = (int) userIdObj;
        return voteRepository.findByUserId(userId);
    }

    @PostMapping("/unvote")
    public String unvoteReview(@RequestParam int reviewId, HttpSession session) {
        Object userIdObj = session.getAttribute("userId");

        if (userIdObj == null) {
            return "Not authenticated";
        }

        int userId = (int) userIdObj;

        // Verificăm dacă userul a votat
        ReviewVote existingVote = voteRepository.findByUserIdAndReviewId(userId, reviewId);

        if (existingVote == null) {
            return "No vote found";
        }

        // Scădem din review
        Review review = reviewRepository.findById(reviewId).orElse(null);
        if (review != null) {
            if ("upvote".equals(existingVote.getVoteType())) {
                review.setUpvotes(review.getUpvotes() - 1);
            } else if ("downvote".equals(existingVote.getVoteType())) {
                review.setDownvotes(review.getDownvotes() - 1);
            }
            reviewRepository.save(review);
        }

        // Ștergem votul
        voteRepository.delete(existingVote);

        return "Vote removed";
    }

    @PutMapping("/edit")
    public String editReview(@RequestBody Map<String, Object> payload, HttpSession session) {
        Object userIdObj = session.getAttribute("userId");
        if (userIdObj == null) return "Not authenticated";

        int userId = (int) userIdObj;
        int reviewId = (int) payload.get("reviewId");
        String newText = (String) payload.get("newText");

        Review review = reviewRepository.findById(reviewId).orElse(null);
        if (review != null && review.getUserId() == userId) {
            review.setReview(newText);
            reviewRepository.save(review);
            return "Review updated";
        }
        return "Unauthorized";
    }

    @DeleteMapping("/delete/{reviewId}")
    public String deleteReview(@PathVariable int reviewId, HttpSession session) {
        Object userIdObj = session.getAttribute("userId");
        Object isAdminObj = session.getAttribute("isAdmin");
        if (userIdObj == null) return "Not authenticated";

        int userId = (int) userIdObj;
        boolean isAdmin = isAdminObj != null && (boolean) isAdminObj;

        Review review = reviewRepository.findById(reviewId).orElse(null);
        if (review != null && (review.getUserId() == userId || isAdmin)) {
            reviewRepository.delete(review);
            return "Review deleted";
        }
        return "Unauthorized";
    }



}
