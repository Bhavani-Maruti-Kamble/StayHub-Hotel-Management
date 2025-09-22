// payment.model.ts
import { Reservation } from './reservation.model';

export interface Payment {
  paymentId?: number;
  amount: number;
  paymentDate: string;          // ISO date string
  paymentMethod: string;        // e.g., CREDIT_CARD, UPI, CASH
  reservation?: Reservation;    // optional back-reference
}
