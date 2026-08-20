import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    // Note: your users are keyed by "username" server-side.
    // If your form field is "email", make sure you're sending
    // whatever field matches your user records (username here).

    // ThIS NOTE IS SO I KNOW WHATS GOING ON WHEN I LOOK BACK ON THIS :)
    this.http.post<any>('http://localhost:3000/api/auth', {
      username: this.email,
      password: this.password
    }).subscribe(res => {
      if (res.valid) {
        localStorage.setItem('currentUser', JSON.stringify(res));
        this.errorMessage = '';
        this.router.navigate(['/profile']);
      } else {
        this.errorMessage = 'Invalid username or password';
      }
    });
  }
}