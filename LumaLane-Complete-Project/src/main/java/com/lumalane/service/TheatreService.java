package com.lumalane.service;

import com.lumalane.dto.TheatreBookingDTO;
import java.time.LocalDate;
import java.util.List;

public interface TheatreService {
    TheatreBookingDTO createBooking(TheatreBookingDTO dto);
    List<TheatreBookingDTO> getAllBookings();
    TheatreBookingDTO getBookingById(Integer id);
    TheatreBookingDTO updateBooking(Integer id, TheatreBookingDTO dto);
    TheatreBookingDTO updateBookingStatus(Integer id, String status);
    void cancelBooking(Integer id);
    void resetAllBookings();
    List<TheatreBookingDTO> getBookingsByShowDate(LocalDate showDate);
    List<TheatreBookingDTO> getBookingsByMovieName(String movieName);
    List<TheatreBookingDTO> getBookingsByCustomerName(String customerName);
}
