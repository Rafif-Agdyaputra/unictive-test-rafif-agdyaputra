import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  form: FormGroup;
  loading = false;
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.errorMsg = 'Form tidak boleh kosong.';
      return;
    }

    const { username, password } = this.form.value;
    this.loading = true;
    this.errorMsg = '';

    this.authService.login(username, password).subscribe({
      next: (res) => {
        localStorage.setItem('accessToken', res.accessToken);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.errorMsg = 'Invalid username or password';
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}
