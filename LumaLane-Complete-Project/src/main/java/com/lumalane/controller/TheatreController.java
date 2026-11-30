package com.lumalane.controller;

import com.lumalane.dto.TheatreBookingDTO;
import com.lumalane.service.TheatreService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/theatre-bookings")
public class TheatreController {

    private final TheatreService theatreService;

    public TheatreController(TheatreService theatreService) {
        this.theatreService = theatreService;
    }

    @PostMapping
    public ResponseEntity<TheatreBookingDTO> bookingAdd(@Valid @RequestBody TheatreBookingDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(theatreService.createBooking(dto));
    }

    @GetMapping
    public ResponseEntity<List<TheatreBookingDTO>> bookingDisplay() {
        return ResponseEntity.ok(theatreService.getAllBookings());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TheatreBookingDTO> bookingGetById(@PathVariable Integer id) {
        return ResponseEntity.ok(theatreService.getBookingById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TheatreBookingDTO> bookingUpdate(@PathVariable Integer id,
                                                           @Valid @RequestBody TheatreBookingDTO dto) {
        return ResponseEntity.ok(theatreService.updateBooking(id, dto));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<TheatreBookingDTO> bookingStatusUpdate(@PathVariable Integer id,
                                                                 @RequestParam String status) {
        return ResponseEntity.ok(theatreService.updateBookingStatus(id, status));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> bookingCancel(@PathVariable Integer id) {
        theatreService.cancelBooking(id);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/reset-all")
    public ResponseEntity<Void> resetAll() {
        theatreService.resetAllBookings();
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/reports/date")
    public ResponseEntity<List<TheatreBookingDTO>> reportByDate(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate showDate) {
        return ResponseEntity.ok(theatreService.getBookingsByShowDate(showDate));
    }

    @GetMapping("/reports/movie")
    public ResponseEntity<List<TheatreBookingDTO>> reportByMovie(@RequestParam String movieName) {
        return ResponseEntity.ok(theatreService.getBookingsByMovieName(movieName));
    }

    @GetMapping("/reports/customer")
    public ResponseEntity<List<TheatreBookingDTO>> reportByCustomer(@RequestParam String customerName) {
        return ResponseEntity.ok(theatreService.getBookingsByCustomerName(customerName));
    }
}
