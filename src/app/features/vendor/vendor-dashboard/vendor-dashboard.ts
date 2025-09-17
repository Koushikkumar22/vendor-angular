import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vendor-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vendor-dashboard.html',
  styleUrl: './vendor-dashboard.scss'
})
export class VendorDashboardComponent {
  // Placeholder for vendor dashboard data
  dashboardData = {
    employeeCount: 25,
    lastUpdate: '2 days ago'
  };
}
