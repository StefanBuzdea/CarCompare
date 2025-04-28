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

    public String getProductionYears() {
        return productionYears;
    }

    public void setProductionYears(String productionYears) {
        this.productionYears = productionYears;
    }

    public Integer getToYear() {
        return toYear;
    }

    public void setToYear(Integer toYear) {
        this.toYear = toYear;
    }

    public String getBodyStyle() {
        return bodyStyle;
    }

    public void setBodyStyle(String bodyStyle) {
        this.bodyStyle = bodyStyle;
    }

    public String getSegment() {
        return segment;
    }

    public void setSegment(String segment) {
        this.segment = segment;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCylinders() {
        return cylinders;
    }

    public void setCylinders(String cylinders) {
        this.cylinders = cylinders;
    }

    public String getDisplacement() {
        return displacement;
    }

    public void setDisplacement(String displacement) {
        this.displacement = displacement;
    }

    public String getTorque() {
        return torque;
    }

    public void setTorque(String torque) {
        this.torque = torque;
    }

    public String getFuelSystem() {
        return fuelSystem;
    }

    public void setFuelSystem(String fuelSystem) {
        this.fuelSystem = fuelSystem;
    }

    public String getFuelCapacity() {
        return fuelCapacity;
    }

    public void setFuelCapacity(String fuelCapacity) {
        this.fuelCapacity = fuelCapacity;
    }

    public String getTopSpeed() {
        return topSpeed;
    }

    public void setTopSpeed(String topSpeed) {
        this.topSpeed = topSpeed;
    }

    public String getDriveType() {
        return driveType;
    }

    public void setDriveType(String driveType) {
        this.driveType = driveType;
    }

    public String getGearbox() {
        return gearbox;
    }

    public void setGearbox(String gearbox) {
        this.gearbox = gearbox;
    }

    public String getFront() {
        return front;
    }

    public void setFront(String front) {
        this.front = front;
    }

    public String getRear() {
        return rear;
    }

    public void setRear(String rear) {
        this.rear = rear;
    }

    public String getTireSize() {
        return tireSize;
    }

    public void setTireSize(String tireSize) {
        this.tireSize = tireSize;
    }

    public String getLength() {
        return length;
    }

    public void setLength(String length) {
        this.length = length;
    }

    public String getWidth() {
        return width;
    }

    public void setWidth(String width) {
        this.width = width;
    }

    public String getHeight() {
        return height;
    }

    public void setHeight(String height) {
        this.height = height;
    }

    public String getFrontRearTrack() {
        return frontRearTrack;
    }

    public void setFrontRearTrack(String frontRearTrack) {
        this.frontRearTrack = frontRearTrack;
    }

    public String getWheelbase() {
        return wheelbase;
    }

    public void setWheelbase(String wheelbase) {
        this.wheelbase = wheelbase;
    }

    public String getCargoVolume() {
        return cargoVolume;
    }

    public void setCargoVolume(String cargoVolume) {
        this.cargoVolume = cargoVolume;
    }

    public String getUnladenWeight() {
        return unladenWeight;
    }

    public void setUnladenWeight(String unladenWeight) {
        this.unladenWeight = unladenWeight;
    }

    public String getHighway() {
        return highway;
    }

    public void setHighway(String highway) {
        this.highway = highway;
    }

    public String getCombined() {
        return combined;
    }

    public void setCombined(String combined) {
        this.combined = combined;
    }

    public String getAcceleration() {
        return acceleration;
    }

    public void setAcceleration(String acceleration) {
        this.acceleration = acceleration;
    }

    public String getAerodynamics() {
        return aerodynamics;
    }

    public void setAerodynamics(String aerodynamics) {
        this.aerodynamics = aerodynamics;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getGroundClearance() {
        return groundClearance;
    }

    public void setGroundClearance(String groundClearance) {
        this.groundClearance = groundClearance;
    }

    public String getGrossWeightLimit() {
        return grossWeightLimit;
    }

    public void setGrossWeightLimit(String grossWeightLimit) {
        this.grossWeightLimit = grossWeightLimit;
    }

    public String getBrandUrl() {
        return brandUrl;
    }

    public void setBrandUrl(String brandUrl) {
        this.brandUrl = brandUrl;
    }

    public String getBrandLogoUrl() {
        return brandLogoUrl;
    }

    public void setBrandLogoUrl(String brandLogoUrl) {
        this.brandLogoUrl = brandLogoUrl;
    }

    public String getModelUrl() {
        return modelUrl;
    }

    public void setModelUrl(String modelUrl) {
        this.modelUrl = modelUrl;
    }

    public String getImageUrls() {
        return imageUrls;
    }

    public void setImageUrls(String imageUrls) {
        this.imageUrls = imageUrls;
    }

    public String getImageFileNames() {
        return imageFileNames;
    }

    public void setImageFileNames(String imageFileNames) {
        this.imageFileNames = imageFileNames;
    }

    public String getDirPath() {
        return dirPath;
    }

    public void setDirPath(String dirPath) {
        this.dirPath = dirPath;
    }

    public Integer getTotalImages() {
        return totalImages;
    }

    public void setTotalImages(Integer totalImages) {
        this.totalImages = totalImages;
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

        // Expresie regulată case-insensitive pentru a găsi prima valoare cu "HP"
        Pattern pattern = Pattern.compile("(\\d+)\\s*[hH][pP]");
        Matcher matcher = pattern.matcher(power);

        if (matcher.find()) {
            return matcher.group(1) + " HP"; // Normalizăm ca "300 HP"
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
