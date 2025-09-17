import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss'
})
export class AdminDashboardComponent {
  // Placeholder for dashboard data
  dashboardData = {
    totalVendors: 150,
    pendingVerifications: 15,
    lastActivity: '3 hours ago'
  };
}
