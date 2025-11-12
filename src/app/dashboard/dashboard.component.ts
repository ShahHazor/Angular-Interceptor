import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthServiceService } from '../service/auth.service.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  profileForm = new FormGroup({
    firstName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    lastName: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [Validators.pattern(/^[0-9]{10}$/)]),
    bio: new FormControl('')
  });

  constructor(private router: Router) {}
  private service = inject(AuthServiceService);

  proceedToSignUp() {
    if (this.profileForm.valid) {
      console.log('Profile data:', this.profileForm.value);
      console.log("this.service",this.service)
      this.service.allUsers().subscribe({
        next: (res) => {
          console.log('✅ Profile Loaded:', res);
        },
        error: (err) => {
          console.error('❌ Getting profile failed:', err);
          console.log('🧾 Error details:', err.error);
        }
      });
    }
  }
}