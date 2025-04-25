package com.carcompare.carcomparebackend.controller;

import com.carcompare.carcomparebackend.model.Car;
import com.carcompare.carcomparebackend.repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@RestController
@RequestMapping("/api/cars")
public class CarController {

    @Autowired
    private CarRepository carRepository;

    @GetMapping("/all")
    public List<Car> getAllCarsRaw() {
        return carRepository.findAll();
    }

    @GetMapping("/filter")
    public ResponseEntity<Page<Car>> filterCars(
            @RequestParam(required = false) String brand,
            @RequestParam(required = false) String model,
            @RequestParam(required = false) String fuel,
            @RequestParam(required = false) String year,
            @RequestParam(required = false) String query,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {

        Pageable pageable = PageRequest.of(page, size);

        // Căutare liberă
        if (query != null && !query.isEmpty()) {
            return ResponseEntity.ok(carRepository.searchCars(query, pageable));
        }

        List<Car> cars = carRepository.findAll().stream()
                .filter(c -> brand == null || (c.getBrand() != null && c.getBrand().equalsIgnoreCase(brand)))
                .filter(c -> model == null || (c.getModel() != null && c.getModel().equalsIgnoreCase(model)))
                .filter(c -> fuel == null || (c.getFuel() != null && c.getFuel().equalsIgnoreCase(fuel)))
                .filter(c -> {
                    if (year == null || year.isEmpty()) return true;

                    try {
                        int selectedYear = Integer.parseInt(year);

                        if (c.getProductionYears() == null) return false;

                        return Arrays.stream(c.getProductionYears().split(",\\s*"))
                                .map(String::trim)
                                .map(y -> {
                                    try {
                                        return Integer.parseInt(y);
                                    } catch (NumberFormatException e) {
                                        return -1;
                                    }
                                })
                                .anyMatch(y -> y >= selectedYear);

                    } catch (NumberFormatException e) {
                        return false;
                    }
                })
                .collect(Collectors.toList());


        int start = (int) pageable.getOffset();
        int end = Math.min((start + pageable.getPageSize()), cars.size());
        Page<Car> pageResult = Page.empty(pageable);

        if (start <= end) {
            pageResult = new org.springframework.data.domain.PageImpl<>(cars.subList(start, end), pageable, cars.size());
        }

        return ResponseEntity.ok(pageResult);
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
                .flatMap(car -> car.getProductionYears() != null ?
                        Arrays.stream(car.getProductionYears().split(",\\s*")) : Stream.empty())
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

    @PostMapping("/add")
    public ResponseEntity<String> addCar(@RequestBody Car newCar) {
        carRepository.save(newCar);
        return ResponseEntity.ok("Car added successfully");
    }


    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteCar(@PathVariable int id) {
        if (!carRepository.existsById(id)) {
            return ResponseEntity.status(404).body("Car not found");
        }

        carRepository.deleteById(id);
        return ResponseEntity.ok("Car deleted successfully");
    }



}
