import { Routes } from '@angular/router';

// Admin Components
import { User } from './component/admin/user/user';
import { HotelComponent } from './component/admin/hotel/hotel';
import { HotelDetailsComponent } from './component/admin/hotel/hotel-details';
import { Room } from './component/admin/room/room';
import { Reservation } from './component/admin/reservation/reservation';
import { Payment } from './component/admin/payment/payment';
import { Review } from './component/admin/review/review';
import { LoginComponent } from './component/admin/login/login';
import { AdminDashboard } from './component/admin/dashboard/dashboard';
  import { AnalyticsReportsComponent } from './component/admin/analytics/analytics';

// User Components
import { UserDashboard } from './component/users/dashboard/dashboard';
import { UserLoginComponent } from './component/users/login/login';
import { Reservation as UserReservation } from './component/users/reservation/reservation';
import { Payment as UserPayment } from './component/users/payment/payment';
import { Review as UserReview } from './component/users/review/review';

export const routes: Routes = [
  // Login routes
  { path: 'admin/login', component: LoginComponent },
  { path: 'users/login', component: UserLoginComponent },

  // Admin routes
  {
    path: 'admin',
    children: [
      { path: 'dashboard', component: AdminDashboard },
      { path: 'users', component: User },
      { path: 'hotels', component: HotelComponent },
      { path: 'hotel-details', component: HotelDetailsComponent },
      { path: 'rooms', component: Room },
      { path: 'reservations', component: Reservation },
      { path: 'payments', component: Payment },
      { path: 'reviews', component: Review },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
         { path: 'analytics', component: AnalyticsReportsComponent },
    ],
  },

  // User routes
  {
    path: 'user',
    children: [
      { path: 'dashboard', component: UserDashboard },
      { path: 'reservations', component: UserReservation },
      { path: 'payments', component: UserPayment },
      { path: 'reviews', component: UserReview },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },

  // Default route
  { path: '', redirectTo: '/admin/login', pathMatch: 'full' },

  // 404 fallback
  { path: '**', redirectTo: '/admin/login' }
];
