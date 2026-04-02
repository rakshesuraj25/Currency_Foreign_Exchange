import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  username: string = '';
  password: string = '';
  agree: boolean = false;

  login() {
    if (!this.username || !this.password || !this.agree) {
      alert('Please enter details and accept terms');
      return;
    }

    console.log('Login user:', this.username);

    // 🔥 Call backend later
    // this.authService.login(this.username)

  }
}
