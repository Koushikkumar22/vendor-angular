import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-leadership-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './leadership-dashboard.html',
  styleUrl: './leadership-dashboard.scss'
})
export class LeadershipDashboardComponent {
  // Placeholder for leadership dashboard data
  analytics = {
    totalVendors: 150,
    totalEmployees: 2500,
    activeVendors: 130
  };
}
