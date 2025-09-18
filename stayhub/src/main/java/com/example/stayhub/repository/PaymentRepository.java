package com.example.stayhub.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.stayhub.model.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

    // 🔹 Find all payments for a reservation
    @Query("SELECT p FROM Payment p WHERE p.reservation.reservationId = :resId")
    List<Payment> findByReservation(@Param("resId") Long reservationId);

    // 🔹 Calculate total revenue
    @Query("SELECT SUM(p.amount) FROM Payment p")
    Double getTotalRevenue();

    // ✅ Find payments by status
    @Query("SELECT p FROM Payment p WHERE p.status = :status")
    List<Payment> findByStatus(@Param("status") String status);

    // ✅ Find payment by reservation ID (single result)
    @Query("SELECT p FROM Payment p WHERE p.reservation.reservationId = :resId")
    Optional<Payment> findPaymentByReservationId(@Param("resId") Long reservationId);
}
