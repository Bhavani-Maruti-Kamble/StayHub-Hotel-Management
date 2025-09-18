 package com.example.stayhub.service;

import org.springframework.stereotype.Service;

import com.example.stayhub.model.Hotel;
import com.example.stayhub.repository.HotelRepository;

import java.util.List;
import java.util.Optional;

@Service
public class HotelService {

    private final HotelRepository hotelRepository;

    // Constructor Injection
    public HotelService(HotelRepository hotelRepository) {
        this.hotelRepository = hotelRepository;
    }

    // ✅ Get all hotels
    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }

    // ✅ Get hotel by ID
    public Optional<Hotel> getHotelById(Long id) {
        return hotelRepository.findById(id);
    }

    // ✅ Save or update hotel
    public Hotel saveHotel(Hotel hotel) {
        return hotelRepository.save(hotel);
    }

    // ✅ Delete hotel by ID
    public void deleteHotel(Long id) {
        hotelRepository.deleteById(id);
    }

    // ✅ Find hotel by location
    public Hotel getHotelByLocation(String location) {
        return (Hotel) hotelRepository.findByLocation(location);
    }
}
