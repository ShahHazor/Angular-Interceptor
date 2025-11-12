import { Component, inject } from '@angular/core';
import { AuthServiceService } from '../service/auth.service.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
 imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
 private authService = inject(AuthServiceService);
  email = '';
  password = '';
  
  constructor(private router: Router) {
    
  }
  ngOnInit() {

  }

  onSubmit() {
    console.log('Form submitted:', this.email, this.password);
  
    this.authService.onLogin({ username: this.email, password: this.password })
      .subscribe({
        next: (res) => {
          console.log("✅ Login success:", res);
          localStorage.setItem('authData', JSON.stringify(res));
          if(localStorage.getItem('authData')){
            this.router.navigate(['/dashboard']);
          } else {
            console.log("No auth data found");
          }
        },
        error: (err) => {
          console.error('❌ Login failed:', err);
          console.log('🧾 Error details:', err.error);
        }
      });
  }

}
