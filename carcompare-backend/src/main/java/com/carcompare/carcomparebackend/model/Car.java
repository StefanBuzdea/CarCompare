package com.carcompare.carcomparebackend.model;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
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

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public Integer getFromYear() {
        return fromYear;
    }

    public String getEngineSpecsTitle() {
        if (engineSpecsTitle == null || engineSpecsTitle.isEmpty()) {
            return "N/A";
        }

        // Elimină orice paranteze și conținutul dintre ele
        return engineSpecsTitle.replaceAll("\\s*\\([^)]*\\)", "").trim();
    }

    public String getPower() {
        if (power == null || power.isEmpty()) {
            return "N/A";
        }

        // Expresie regulată pentru a găsi prima valoare cu "HP"
        Pattern pattern = Pattern.compile("(\\d+ HP)");
        Matcher matcher = pattern.matcher(power);

        if (matcher.find()) {
            return matcher.group(1); // Returnează doar prima valoare de tip "350 HP"
        }

        return "N/A"; // Dacă nu găsește nimic, returnează "N/A"
    }

    public String getFuel() {
        return fuel;
    }

    public String getFirstImageUrl() {
        if (imageUrls == null || imageUrls.isEmpty()) {
            return "https://via.placeholder.com/200"; // Placeholder dacă nu există imagini
        }

        // Împarte string-ul folosind ", " ca separator
        String[] images = imageUrls.split(", ");

        // Returnează prima imagine (dacă există)
        return images.length > 0 ? images[0] : "https://via.placeholder.com/200";
    }


    // ToString, Equals, and HashCode methods (optional for debugging)
}
