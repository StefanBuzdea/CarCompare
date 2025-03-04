package com.carcompare.carcomparebackend.repository;

import com.carcompare.carcomparebackend.model.Car;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CarRepository extends JpaRepository<Car, Integer> {
    // Metode personalizate (dacă sunt necesare) pot fi adăugate aici
}
