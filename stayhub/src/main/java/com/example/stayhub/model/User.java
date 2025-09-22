package com.example.stayhub.model;

import java.time.LocalDateTime;
import java.util.List;

import jakarta.persistence.*;
import lombok.Data;
 

@Data 
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long userId;

    private String name;
    private String email;
    private String phone;
    private String password;
    private String role; // CUSTOMER / ADMIN

      private LocalDateTime lastLogin;
  
 @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
  private List<Reservation> reservations;

  @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
  private List<Review> reviews;

  @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
  private List<Payment> payments;
    
}



