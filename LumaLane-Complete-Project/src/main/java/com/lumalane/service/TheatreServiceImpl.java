package com.lumalane.service;

import com.lumalane.dto.TheatreBookingDTO;
import com.lumalane.entity.TheatreBooking;
import com.lumalane.repository.TheatreRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
public class TheatreServiceImpl implements TheatreService {

    private static final Pattern SHOW_TIME_PATTERN =
            Pattern.compile("^(0?[1-9]|1[0-2]):[0-5][0-9]\\s?(AM|PM|am|pm)$|^([01]?[0-9]|2[0-3]):[0-5][0-9]$");

    private final TheatreRepository theatreRepository;

    public TheatreServiceImpl(TheatreRepository theatreRepository) {
        this.theatreRepository = theatreRepository;
    }

    @Override
    @Transactional
    public TheatreBookingDTO createBooking(TheatreBookingDTO dto) {
        validateBooking(dto);
        if (theatreRepository.count() == 0) {
            try { theatreRepository.resetAutoIncrement(); } catch (Exception ignored) {}
        }
        TheatreBooking entity = new TheatreBooking();
        mapDtoToEntity(dto, entity);
        TheatreBooking saved = theatreRepository.save(entity);
        return mapEntityToDto(saved);
    }

    @Override
    public List<TheatreBookingDTO> getAllBookings() {
        return theatreRepository.findAll()
                .stream()
                .map(this::mapEntityToDto)
                .collect(Collectors.toList());
    }

    @Override
    public TheatreBookingDTO getBookingById(Integer id) {
        TheatreBooking entity = theatreRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found with ID: " + id));
        return mapEntityToDto(entity);
    }

    @Override
    @Transactional
    public TheatreBookingDTO updateBooking(Integer id, TheatreBookingDTO dto) {
        validateBooking(dto);
        TheatreBooking existing = theatreRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found with ID: " + id));
        mapDtoToEntity(dto, existing);
        TheatreBooking updated = theatreRepository.save(existing);
        return mapEntityToDto(updated);
    }

    @Override
    @Transactional
    public TheatreBookingDTO updateBookingStatus(Integer id, String status) {
        String normalized = status == null ? "" : status.trim().toUpperCase();
        if (!List.of("CONFIRMED", "COLLECTED", "CANCELLED").contains(normalized)) {
            throw new IllegalArgumentException("Invalid booking status: " + status);
        }
        TheatreBooking existing = theatreRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found with ID: " + id));
        existing.setBookingStatus(normalized);
        return mapEntityToDto(theatreRepository.save(existing));
    }

    @Override
    @Transactional
    public void cancelBooking(Integer id) {
        if (!theatreRepository.existsById(id)) {
            throw new IllegalArgumentException("Booking not found with ID: " + id);
        }
        theatreRepository.deleteById(id);
        theatreRepository.flush();
        if (theatreRepository.count() == 0) {
            try { theatreRepository.resetAutoIncrement(); } catch (Exception ignored) {}
        }
    }

    @Override
    @Transactional
    public void resetAllBookings() {
        theatreRepository.deleteAllInBatch();
        theatreRepository.flush();
        try { theatreRepository.resetAutoIncrement(); } catch (Exception ignored) {}
    }

    @Override
    public List<TheatreBookingDTO> getBookingsByShowDate(LocalDate showDate) {
        return theatreRepository.findByShowDate(showDate)
                .stream()
                .map(this::mapEntityToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<TheatreBookingDTO> getBookingsByMovieName(String movieName) {
        List<TheatreBooking> exact = theatreRepository.findByMovieNameIgnoreCase(movieName);
        List<TheatreBooking> results = exact.isEmpty()
                ? theatreRepository.findByMovieNameContainingIgnoreCase(movieName)
                : exact;
        return results.stream().map(this::mapEntityToDto).collect(Collectors.toList());
    }

    @Override
    public List<TheatreBookingDTO> getBookingsByCustomerName(String customerName) {
        List<TheatreBooking> exact = theatreRepository.findByCustomerNameIgnoreCase(customerName);
        List<TheatreBooking> results = exact.isEmpty()
                ? theatreRepository.findByCustomerNameContainingIgnoreCase(customerName)
                : exact;
        return results.stream().map(this::mapEntityToDto).collect(Collectors.toList());
    }

    private void validateBooking(TheatreBookingDTO dto) {
        if (dto.getSeatsBooked() == null || dto.getSeatsBooked() <= 0) {
            throw new IllegalArgumentException("Seats booked must be greater than 0");
        }
        if (dto.getShowTime() == null || !SHOW_TIME_PATTERN.matcher(dto.getShowTime().trim()).matches()) {
            throw new IllegalArgumentException("Invalid show time format (expected e.g. 06:45 PM)");
        }
    }

    private void mapDtoToEntity(TheatreBookingDTO dto, TheatreBooking entity) {
        entity.setCustomerName(dto.getCustomerName().trim());
        entity.setMovieName(dto.getMovieName().trim());
        entity.setShowDate(dto.getShowDate());
        entity.setShowTime(dto.getShowTime().trim());
        entity.setSeatsBooked(dto.getSeatsBooked());

        BigDecimal unit = (dto.getUnitPrice() != null && dto.getUnitPrice().compareTo(BigDecimal.ZERO) > 0)
                ? dto.getUnitPrice()
                : new BigDecimal("240.00");
        entity.setUnitPrice(unit);
        entity.setTotalAmount(unit.multiply(BigDecimal.valueOf(dto.getSeatsBooked())));

        if (dto.getSelectedSeats() != null) {
            entity.setSelectedSeats(dto.getSelectedSeats().trim());
        }
        if (dto.getTheatreName() != null) {
            entity.setTheatreName(dto.getTheatreName().trim());
        }
        if (dto.getCityName() != null) {
            entity.setCityName(dto.getCityName().trim());
        }
        if (dto.getBookingStatus() != null && !dto.getBookingStatus().isBlank()) {
            entity.setBookingStatus(dto.getBookingStatus().trim().toUpperCase());
        } else if (entity.getBookingStatus() == null) {
            entity.setBookingStatus("CONFIRMED");
        }
    }

    private TheatreBookingDTO mapEntityToDto(TheatreBooking entity) {
        TheatreBookingDTO dto = new TheatreBookingDTO();
        dto.setBookingId(entity.getBookingId());
        dto.setCustomerName(entity.getCustomerName());
        dto.setMovieName(entity.getMovieName());
        dto.setShowDate(entity.getShowDate());
        dto.setShowTime(entity.getShowTime());
        dto.setSeatsBooked(entity.getSeatsBooked());
        dto.setUnitPrice(entity.getUnitPrice());
        dto.setTotalAmount(entity.getTotalAmount());
        dto.setSelectedSeats(entity.getSelectedSeats());
        dto.setTheatreName(entity.getTheatreName());
        dto.setCityName(entity.getCityName());
        dto.setBookingStatus(entity.getBookingStatus());
        return dto;
    }
}
