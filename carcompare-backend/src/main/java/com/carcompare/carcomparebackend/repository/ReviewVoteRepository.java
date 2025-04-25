package com.carcompare.carcomparebackend.repository;

import com.carcompare.carcomparebackend.model.ReviewVote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReviewVoteRepository extends JpaRepository<ReviewVote, Integer> {
    List<ReviewVote> findByUserId(int userId);
    ReviewVote findByUserIdAndReviewId(int userId, int reviewId);
}
