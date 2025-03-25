package com.carcompare.carcomparebackend.repository;

import com.carcompare.carcomparebackend.model.Car;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CarRepository extends JpaRepository<Car, Integer> {
    // Metode personalizate (dacă sunt necesare) pot fi adăugate aici
    Page<Car> findAll(Pageable pageable);
    List<Car> findAll();


//    @Query("SELECT c FROM Car c WHERE " +
//            "(:brand IS NULL OR c.brand = :brand) AND " +
//            "(:model IS NULL OR c.model = :model) AND " +
//            "(:fuel IS NULL OR c.fuel = :fuel) AND " +
//            "(:fromYear IS NULL OR c.fromYear >= :fromYear)")
//    Page<Car> findByFilters(@Param("brand") String brand,
//                            @Param("model") String model,
//                            @Param("fuel") String fuel,
//                            @Param("fromYear") Integer fromYear,
//                            Pageable pageable);

    @Query("SELECT c FROM Car c WHERE " +
            "LOWER(c.brand) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
            "LOWER(c.model) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
            "LOWER(c.fuel) LIKE LOWER(CONCAT('%', :query, '%'))")
    Page<Car> searchCars(@Param("query") String query, Pageable pageable);

//    @Query("SELECT c FROM Car c WHERE " +
//            "(:brand IS NULL OR c.brand = :brand) AND " +
//            "(:model IS NULL OR c.model = :model) AND " +
//            "(:fuel IS NULL OR c.fuel = :fuel) AND " +
//            "(:year IS NULL OR c.productionYears LIKE %:year%)")
//    Page<Car> findByProductionYear(
//            @Param("brand") String brand,
//            @Param("model") String model,
//            @Param("fuel") String fuel,
//            @Param("year") String year,
//            Pageable pageable
//    );

}
