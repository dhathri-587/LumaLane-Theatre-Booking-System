package com.lumalane.repository;

import com.lumalane.entity.TheatreBooking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface TheatreRepository extends JpaRepository<TheatreBooking, Integer> {

    List<TheatreBooking> findByShowDate(LocalDate showDate);

    List<TheatreBooking> findByMovieNameIgnoreCase(String movieName);

    List<TheatreBooking> findByCustomerNameIgnoreCase(String customerName);

    List<TheatreBooking> findByMovieNameContainingIgnoreCase(String movieName);

    List<TheatreBooking> findByCustomerNameContainingIgnoreCase(String customerName);

    @Modifying
    @Query(value = "ALTER TABLE TheatreBookings AUTO_INCREMENT = 1", nativeQuery = true)
    void resetAutoIncrement();
}
