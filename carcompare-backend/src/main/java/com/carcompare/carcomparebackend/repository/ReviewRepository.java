package com.carcompare.carcomparebackend.repository;

import com.carcompare.carcomparebackend.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Integer> {
    List<Review> findByCarId(int carId);
    List<Review> findTop5ByCarIdOrderByUpvotesDesc(int carId);

}
