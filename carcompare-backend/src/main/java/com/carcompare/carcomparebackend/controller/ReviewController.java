package com.carcompare.carcomparebackend.controller;

import com.carcompare.carcomparebackend.model.Review;
import com.carcompare.carcomparebackend.model.ReviewVote;
import com.carcompare.carcomparebackend.repository.ReviewRepository;
import com.carcompare.carcomparebackend.repository.ReviewVoteRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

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

    @GetMapping("/review-insights/{carId}")
    public Map<String, Object> getReviewInsights(@PathVariable int carId) {
        List<Review> topReviews = reviewRepository.findTop5ByCarIdOrderByUpvotesDesc(carId);
        if (topReviews.isEmpty()) {
            return Map.of("status", "error", "message", "Insufficient reviews");
        }

        List<String> extractedKeywords = new ArrayList<>();

        for (Review review : topReviews) {
            extractedKeywords.addAll(extractImportantPhrases(review.getReview()));
        }

        return Map.of(
                "status", "ok",
                "carId", carId,
                "keywords", extractedKeywords
        );
    }

    // Helper simplu
    private List<String> extractImportantPhrases(String text) {
        String[] stopwords = {
                "the", "and", "with", "for", "but", "are", "this", "that", "have", "has", "had",
                "from", "very", "just", "more", "also", "all", "you", "was", "than", "its",
                "it's", "a", "an", "of", "in", "on", "at", "to", "by", "is", "it", "be", "as"
        };

        Set<String> stopSet = new HashSet<>(Arrays.asList(stopwords));
        List<String> result = new ArrayList<>();

        String[] words = text.split("\\W+"); // split by non-word
        for (int i = 0; i < words.length; i++) {
            String word = words[i].toLowerCase();

            if (word.equals("not")) {
                // Căutăm următorul cuvânt valoros în următoarele 1-3 poziții
                for (int j = 1; j <= 3 && i + j < words.length; j++) {
                    String next = words[i + j].toLowerCase();
                    if (next.length() > 3 && !stopSet.contains(next)) {
                        result.add("not " + next);
                        break;
                    }
                }
                continue; // am procesat negarea
            }

            if (word.length() > 3 && !stopSet.contains(word)) {
                result.add(word);
            }

            if (i < words.length - 1) {
                String nextWord = words[i + 1].toLowerCase();
                if (!stopSet.contains(word) && !stopSet.contains(nextWord)) {
                    result.add(word + " " + nextWord);
                }
            }
        }

        Map<String, Long> freq = result.stream()
                .collect(Collectors.groupingBy(w -> w, Collectors.counting()));

        return freq.entrySet().stream()
                .sorted((e1, e2) -> Long.compare(e2.getValue(), e1.getValue()))
                .map(Map.Entry::getKey)
                .limit(10)
                .collect(Collectors.toList());
    }




}
