package com.carcompare.carcomparebackend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Car {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String brand;
    private String model;
    private String productionYears;
    private Integer fromYear;
    private Integer toYear;
    private String bodyStyle;
    private String segment;
    private String title;
    private String description;
    private String engineSpecsTitle;
    private String cylinders;
    private String displacement;
    private String power;
    private String torque;
    private String fuelSystem;
    private String fuel;
    private String fuelCapacity;
    private String topSpeed;
    private String driveType;
    private String gearbox;
    private String front;
    private String rear;
    private String tireSize;
    private String length;
    private String width;
    private String height;
    private String frontRearTrack;
    private String wheelbase;
    private String cargoVolume;
    private String unladenWeight;
    private String highway;
    private String combined;
    private String acceleration;
    private String aerodynamics;
    private String city;
    private String groundClearance;
    private String grossWeightLimit;
    private String brandUrl;
    private String brandLogoUrl;
    private String modelUrl;
    private String imageUrls;
    private String imageFileNames;
    private String dirPath;
    private Integer totalImages;

    // Getters and Setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }
    // ToString, Equals, and HashCode methods (optional for debugging)
}
