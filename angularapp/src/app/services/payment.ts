// payment.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Payment } from '../models/payment.model';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  private baseUrl = 'http://localhost:8081/api/payments'; // Adjust your backend URL

  constructor(private http: HttpClient) { }

  // ✅ Get all payments
  getAllPayments(): Observable<Payment[]> {
    return this.http.get<Payment[]>(this.baseUrl);
  }

  // ✅ Get payment by ID
  getPaymentById(id: number): Observable<Payment> {
    return this.http.get<Payment>(`${this.baseUrl}/${id}`);
  }

  // ✅ Create new payment
  createPayment(payment: Payment): Observable<Payment> {
    return this.http.post<Payment>(this.baseUrl, payment);
  }

  // ✅ Update payment
  updatePayment(id: number, payment: Payment): Observable<Payment> {
    return this.http.put<Payment>(`${this.baseUrl}/${id}`, payment);
  }

  // ✅ Delete payment
  deletePayment(id: number): Observable<string> {
    return this.http.delete<string>(`${this.baseUrl}/${id}`);
  }

  // ✅ Get payments by status
  getPaymentsByStatus(status: string): Observable<Payment[]> {
    return this.http.get<Payment[]>(`${this.baseUrl}/status/${status}`);
  }

  // ✅ Get payment by reservation ID
  getPaymentByReservation(reservationId: number): Observable<Payment> {
    return this.http.get<Payment>(`${this.baseUrl}/reservation/${reservationId}`);
  }
}
