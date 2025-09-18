package com.example.stayhub.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "hotels")
public class Hotel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long hotelId;

    private String name;
    private String location;
    private String description;
    private String contactNumber;

     @OneToMany(mappedBy = "hotel", cascade = CascadeType.ALL)
@JsonIgnoreProperties("hotel")   // prevents infinite loop
private List<Room> rooms;

  @OneToMany(mappedBy = "hotel", cascade = CascadeType.ALL)
  private List<Review> reviews;
}

