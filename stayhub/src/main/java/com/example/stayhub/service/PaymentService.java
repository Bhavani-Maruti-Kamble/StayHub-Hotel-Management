package com.example.stayhub.service;

import org.springframework.stereotype.Service;
import com.example.stayhub.model.Payment;
import com.example.stayhub.repository.PaymentRepository;

import java.util.List;
import java.util.Optional;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;

    public PaymentService(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public Optional<Payment> getPaymentById(Long id) {
        return paymentRepository.findById(id);
    }

    public Payment savePayment(Payment payment) {
        return paymentRepository.save(payment);
    }

    public void deletePayment(Long id) {
        paymentRepository.deleteById(id);
    }

    // ✅ Corrected: Get payments by status
    public List<Payment> getPaymentsByStatus(String status) {
        return paymentRepository.findByStatus(status);
    }

    // ✅ Corrected: Get payment by reservation ID
    public Optional<Payment> getPaymentByReservation(Long reservationId) {
        return paymentRepository.findPaymentByReservationId(reservationId);
    }
}
