import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements AfterViewInit, OnInit {
  @ViewChild('txtUsername') usernameInputElement: ElementRef;
  @ViewChild('txtOtp') otpInputElement: ElementRef;

  username: string;
  password: string;
  otp: string;
  showOtp: boolean;
  showResetPass: boolean;
  errorText: string;
  spinnerVisible: boolean;

  constructor(
    private router: Router,
    private api: ApiService,
    private auth: AuthService,
  ) {
    this.username = environment.username;
    this.password = environment.password;
    this.otp = environment.otp;
    this.showOtp = false;
    this.showResetPass = false;
    this.errorText = '';
    this.spinnerVisible = false;
  }

  ngOnInit(): void {
    console.log('Login init');

    if (this.auth.userInfo) {
      console.log('User session still valid, navigating to dashboard...');
      this.router.navigate(['dashboard']);
    }
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.usernameInputElement.nativeElement.focus();
    }, 0);
  }

  public async login() {
    if (this.username.trim() === '') {
      this.errorText = 'Đăng nhập không thành công';
      setTimeout(() => {
        this.errorText = '';
      }, 3000);
    } else {
      this.errorText = '';
    }

    if (this.password === '') {
      this.errorText = 'Đăng nhập không thành công';
    } else {
      this.errorText = '';
    }

    if (this.errorText === '' && this.errorText === '') {
      this.showSpinner();

      try {
        const res = await this.api.login(this.username, this.password);

        this.hideSpinner();

        if (res.code === 1) {
          this.errorText = '';
          this.showOtp = true;

          setTimeout(() => {
            this.otpInputElement.nativeElement.focus();
          }, 0);
        } else {
          this.errorText = 'Đăng nhập không thành công';
        }
      } catch (err) {
        console.error('Login error:', err);
        this.hideSpinner();
        this.errorText = 'Đăng nhập không thành công';
      }
    }
  }

  public async verifyOtp() {
    if (this.otp.trim() === '') {
      this.errorText = 'Chưa nhập OTP';
      return;
    } else {
      this.errorText = '';
    }

    this.showSpinner();

    try {
      const res = await this.api.verifyOtp(this.username, this.otp);

      this.hideSpinner();

      if (res.code === 1) {
        this.errorText = '';
        this.auth.cacheUserInfo(res.data);
        this.router.navigate(['dashboard']);
      } else {
        this.errorText = 'Xác thực OTP không thành công';
      }
    } catch (err) {
      console.error('Verify OTP error:', err);
      this.hideSpinner();
      this.errorText = 'Xác thực OTP không thành công';
    }
  }

  public showResetPasswordPane() {
    this.showResetPass = true;
    this.errorText = '';

    setTimeout(() => {
      this.usernameInputElement.nativeElement.focus();
    }, 0);
  }

  public async resetPassword() {
    if (this.username.trim() === '') {
      this.errorText = 'Chưa nhập tên đăng nhập';
      setTimeout(() => {
        this.errorText = '';
      }, 3000);
      return;
    } else {
      this.errorText = '';
    }

    this.showSpinner();

    try {
      const res = await this.api.resetPassword(this.username);

      this.hideSpinner();

      if (res.code === 1) {
        this.errorText = '';
        this.showResetPass = false;

        setTimeout(() => {
          this.usernameInputElement.nativeElement.focus();
        }, 0);
      } else {
        this.errorText = 'Đặt lại mật khẩu không thành công';
      }
    } catch (err) {
      console.error('Reset password error:', err);
      this.hideSpinner();
      this.errorText = 'Đặt lại mật khẩu không thành công';
    }
  }

  public showLoginPane() {
    this.showResetPass = false;
    this.errorText = '';

    setTimeout(() => {
      this.usernameInputElement.nativeElement.focus();
    }, 0);
  }

  private hideSpinner() {
    this.spinnerVisible = false;
  }

  private showSpinner() {
    this.spinnerVisible = true;
  }
}
