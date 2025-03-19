package com.carcompare.carcomparebackend.controller;

import com.carcompare.carcomparebackend.model.Car;
import com.carcompare.carcomparebackend.repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/cars")
public class CarController {

    @Autowired
    private CarRepository carRepository;

    @GetMapping("/filter")
    public Page<Car> filterCars(
            @RequestParam(required = false) String brand,
            @RequestParam(required = false) String model,
            @RequestParam(required = false) String fuel,
            @RequestParam(required = false) Integer fromYear,
            @RequestParam(required = false) String query,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {

        Pageable pageable = PageRequest.of(page, size);

        if (query != null && !query.isEmpty()) {
            return carRepository.searchCars(query, pageable);
        }

        return carRepository.findByFilters(brand, model, fuel, fromYear, pageable);
    }

    @GetMapping("/filters")
    public Map<String, List<String>> getFilters() {
        List<Car> cars = carRepository.findAll();

        List<String> brands = cars.stream()
                .map(Car::getBrand)
                .distinct()
                .sorted()
                .collect(Collectors.toList());

        List<String> models = cars.stream()
                .map(Car::getModel)
                .distinct()
                .sorted()
                .collect(Collectors.toList());

        List<String> fuels = cars.stream()
                .map(Car::getFuel)
                .filter(fuel -> fuel != null && !fuel.isEmpty())
                .distinct()
                .sorted()
                .collect(Collectors.toList());

        List<String> years = cars.stream()
                .map(car -> String.valueOf(car.getFromYear()))
                .distinct()
                .sorted()
                .collect(Collectors.toList());

        Map<String, List<String>> filters = new HashMap<>();
        filters.put("brands", brands);
        filters.put("models", models);
        filters.put("fuels", fuels);
        filters.put("years", years);

        return filters;
    }

    @GetMapping
    public Page<Car> getAllCars(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return carRepository.findAll(pageable);
    }

    @GetMapping("/{id}")
    public Car getCarById(@PathVariable int id) {
        Car car = carRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Car not found with ID: " + id));
        return car;
    }
//    @GetMapping("/{id}")
//    public ResponseEntity<Car> getCarById(@PathVariable int id) {
//    return carRepository.findById(id)
//            .map(car -> ResponseEntity.ok().body(car))
//            .orElseGet(() -> ResponseEntity.notFound().build());
//    }
}
