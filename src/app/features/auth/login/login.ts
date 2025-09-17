import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
// Update the path below to the correct relative path if needed
// Update the path below to the correct relative path if needed
// Update the path below to the correct relative path if needed
// Update the path below to the correct relative path if needed
import { AuthService } from '../../../core/auth.service';
// If the above path is still incorrect, adjust the number of '../' or use your IDE to locate the correct path.

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {
  credentials = { email: '', password: '' };
  error: string | null = null;

  constructor(@Inject(AuthService) private authService: AuthService, private router: Router) {}

  login() {
    this.error = null;
    this.authService.login(this.credentials).subscribe(
      () => {
        if (this.authService.hasRole('Admin')) {
          this.router.navigate(['/admin/dashboard']);
        } else if (this.authService.hasRole('Vendor')) {
          this.router.navigate(['/vendor/dashboard']);
        } else if (this.authService.hasRole('Leadership')) {
          this.router.navigate(['/leadership/dashboard']);
        } else {
          this.router.navigate(['/']);
        }
      },
      (error: any) => {
        this.error = 'Invalid email or password.';
      }
    );
  }
}
