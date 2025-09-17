import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.scss'
})
export class EmployeeFormComponent implements OnInit {
  employee: any = { firstName: '', lastName: '', employeeCode: '', jobTitle: '' };
  employeeId: string | null = null;

  constructor(private route: ActivatedRoute, private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.employeeId = this.route.snapshot.paramMap.get('id');
    if (this.employeeId) {
  this.http.get(`api/vendor/employees/${this.employeeId}`).subscribe((data: any) => {
        this.employee = data;
      });
    }
  }

  saveEmployee() {
    if (this.employeeId) {
      this.http.put(`api/vendor/employees/${this.employeeId}`, this.employee).subscribe(() => {
        this.router.navigate(['/vendor/employees']);
      });
    } else {
      this.http.post('api/vendor/employees', this.employee).subscribe(() => {
        this.router.navigate(['/vendor/employees']);
      });
    }
  }
}