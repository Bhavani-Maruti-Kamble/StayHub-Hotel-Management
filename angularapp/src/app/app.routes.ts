import { Routes } from '@angular/router';
import { HotelDetails } from './component/hotel-details/hotel-details';

// Admin Components
import { User } from './component/admin/user/user';
import { HotelComponent } from './component/admin/hotel/hotel';
import { Room } from './component/admin/room/room';
import { Reservation } from './component/admin/reservation/reservation';
import { Payment } from './component/admin/payment/payment';  // ✅ rename correctly
import { Review } from './component/admin/review/review';
import { LoginComponent } from './component/admin/login/login';
import { AdminDashboard } from './component/admin/dashboard/dashboard';
import { AnalyticsReportsComponent } from './component/admin/analytics/analytics';
import { Experience } from './component/admin/experience/experience';

// User Components
import { Login } from './component/users/login/login';
import { Reservation as UserReservation } from './component/users/reservation/reservation';
import { UserPayment } from './component/users/user-payment/user-payment';  
import { Review as UserReview } from './component/users/review/review';

// ✅ New Services Page
import { ServicesComponent } from './component/admin/services/services';

export const routes: Routes = [
  { path: 'hotel-details', component: HotelDetails },

  // Login routes
  { path: 'admin/login', component: LoginComponent },
  { path: 'users/login', component: Login },

  // Admin routes
  {
    path: 'admin',
    children: [
      { path: 'dashboard', component: AdminDashboard },
      { path: 'users', component: User },
      { path: 'hotels', component: HotelComponent },
      { path: 'rooms', component: Room },
      { path: 'reservations', component: Reservation },
      { path: 'payments', component: Payment }, // ✅ corrected
      { path: 'reviews', component: Review },
      { path: 'experience', component: Experience },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'analytics', component: AnalyticsReportsComponent },
    ],
  },

  // User routes
  {
    path: 'user',
    children: [
      { path: 'reservations', component: UserReservation },
      { path: 'payments', component: UserPayment }, // ✅ corrected
      { path: 'reviews', component: UserReview },
      { path: 'experience', component: Experience },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },

  // ✅ Services Page route
  { path: 'services', component: ServicesComponent },

  // Default route
  { path: '', redirectTo: '/users/login', pathMatch: 'full' },

  // 404 fallback
  { path: '**', redirectTo: '/users/login' }
];
