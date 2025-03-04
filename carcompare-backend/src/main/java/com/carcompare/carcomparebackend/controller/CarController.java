package com.carcompare.carcomparebackend.controller;

import com.carcompare.carcomparebackend.model.Car;
import com.carcompare.carcomparebackend.repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
@RequestMapping("/api/cars")
public class CarController {

    @Autowired
    private CarRepository carRepository;

    // Obține toate mașinile
    @GetMapping
    public List<Car> getAllCars() {
        return carRepository.findAll();
    }

    // Obține o mașină după ID
    @GetMapping("/{id}")
    public Car getCarById(@PathVariable int id) {
        return carRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Car not found with ID: " + id));
    }
}
