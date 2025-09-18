package com.example.stayhub.model;


import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "payments")
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long paymentId;

    private Double amount;
    private String paymentMethod; // CARD, UPI, NETBANKING
    private LocalDateTime paymentDate;
    private String status; // SUCCESS, FAILED, PENDING

    @OneToOne
    @JoinColumn(name = "reservation_id")
    private Reservation reservation;

      @ManyToOne
  @JoinColumn(name = "user_id")
  private User user;
}

