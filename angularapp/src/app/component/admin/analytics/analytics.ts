import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-analytics-reports',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  templateUrl: './analytics.html',
  styleUrls: ['./analytics.css']
})
export class AnalyticsReportsComponent {

  // Summary stats
  totalBookings = 235;
  totalRevenue = 452000;
  occupancyRate = 78;
  totalCustomers = 180;

  // Bar chart - multi-shade professional blues
  barChartLabels: string[] = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: this.barChartLabels,
    datasets: [
      { 
        data: [20, 35, 40, 25, 50, 65], 
        label: 'Bookings', 
        backgroundColor: [
          '#0066CC', // dark blue
          '#007BFF', // main blue
          '#3399FF', // lighter blue
          '#66B2FF', // soft sky blue
          '#3399FF', // lighter blue
          '#007BFF'  // main blue
        ],
        borderColor: '#000',
        borderWidth: 1,
        borderRadius: 5
      }
    ]
  };
  barChartOptions: ChartConfiguration<'bar'>['options'] = { 
    responsive: true,
    plugins: {
      legend: { labels: { color: '#000', font: { weight: 'bold' } } }
    },
    scales: {
      x: { ticks: { color: '#000' }, grid: { color: 'rgba(0,0,0,0.05)' } },
      y: { ticks: { color: '#000' }, grid: { color: 'rgba(0,0,0,0.05)' } }
    }
  };
  barChartType: 'bar' = 'bar';

  // Pie chart - multi-shade blues for professional look
  pieChartLabels: string[] = ['Single', 'Double', 'Suite', 'Deluxe'];
  pieChartData: ChartConfiguration<'pie'>['data'] = {
    labels: this.pieChartLabels,
    datasets: [
      { 
        data: [40, 30, 15, 15], 
        backgroundColor: [
          '#0056B3', 
          '#007BFF',  
          '#3399FF',  
          '#66B2FF'  
        ],
        borderColor: '#000',
        borderWidth: 1,
        hoverOffset: 10
      }
    ]
  };
  pieChartType: 'pie' = 'pie';

}
