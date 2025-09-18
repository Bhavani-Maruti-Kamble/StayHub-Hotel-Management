package com.example.stayhub.model;

import java.util.List;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "rooms")
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long roomId;

    private String roomNumber;
    private String roomType; // Single, Double, Suite
    private Double pricePerNight;
    private Boolean available;

  @ManyToOne
  @JoinColumn(name = "hotel_id")
  private Hotel hotel;

  @OneToMany(mappedBy = "room", cascade = CascadeType.ALL)
  private List<Reservation> reservations;
}

