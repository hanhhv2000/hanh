import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { CamStatusManagerService } from 'src/app/services/cam-status-manager.service';
import * as moment from 'moment';
import { ApiService } from 'src/app/services/api.service';
import { AppConfigService } from 'src/app/services/app-config.service';
import { AuthService } from 'src/app/services/auth.service';
import { environment } from 'src/environments/environment';
import { Subscription } from 'rxjs';
import { ShareDataService } from '../share-data.service';
import { DieukhoanComponent } from 'app/shared/components/dieukhoan/dieukhoan.component';
export let browserRefresh = false;
const CACHE_LOGIN_COUNTER = 'login_Counter';
const TIMER: number = 300;
const ERRORTIMELOGIN: number = 6;
const CACHE_USER_INFO = 'userInfo';
const CACHE_USER_ROLE = 'userRoles';
const ACCEPT_ITEMS = 'acceptCutomer';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements AfterViewInit, OnInit {
  @ViewChild('txtUsername') usernameInputElement: ElementRef;
  @ViewChild('txtPassword') passwordInputElement: ElementRef;
  @ViewChild('txtOtp') otpInputElement: ElementRef;
  @ViewChild('txtResetOtp') reset_otpInputElement: ElementRef;
  @ViewChild('dieukhoanApp') dieukhoanApp!: DieukhoanComponent;
  reset_otp = ''
  appTitle: string;
  customerName: string;
  username: string;
  password: string;
  rememberMe: boolean = true;
  otp: string;
  showOtp: boolean = false;
  showResetPass: boolean = false;
  showResetPassOTP: boolean = false;
  spinnerVisible: boolean = false;
  loginCounter: number = 0;
  counter: number;
  intervalTimer;
  ontervalTimer;
  btnLogin: boolean = false;
  timeLeft: number;
  time = true;
  startTimeLogin: any;
  ErrorShowNote: boolean = false;
  subscription: Subscription[] = [];
  title: string;

  constructor(
    private router: Router,
    private api: ApiService,
    private appConfig: AppConfigService,
    private auth: AuthService,
    private cam_status_manager: CamStatusManagerService,
    private ser: ShareDataService,
  ) {
    this.subscription.push(router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        browserRefresh = !router.navigated;
        // console.log('br', browserRefresh)
      }
    }));
  }

  ngOnInit(): void {
    console.log('Login component init');
    if (this.auth.userInfo) {
      console.log('User session still valid, navigating to dashboard...');
      this.router.navigate(['dashboard/display-cam']);
    } else {
      this.appTitle = this.appConfig.appTitle;
      this.customerName = this.appConfig.customerName;
      this.username = environment.username;
      if (this.auth.tokenToLogout && this.auth.userToLogout) {
        try {
          this.api.logout_aicam(this.auth.userToLogout, this.auth.tokenToLogout);
          console.log('Logout called');
        } catch (err) {
          console.log('Log user out of last session failed!', JSON.stringify(err));
        } finally {
          this.auth.userToLogout = null;
          this.auth.tokenToLogout = null;
        }
      }
    }
  }

  ngAfterViewInit(): void {
    console.debug(`Current route: ${this.router.url}`);
    setTimeout(() => {
      this.usernameInputElement.nativeElement.focus();
    }, 0);
  }

  public async login() {
    if (this.username.trim() === undefined || this.username.trim() === '') {
      this.ser.showSuccess('Chưa nhập tên đăng nhập.');
      setTimeout(() => {
        this.usernameInputElement.nativeElement.focus();
      }, 0);
      return;
    }
    if (this.password === undefined || this.password === '') {
      this.ser.showWarn('Chưa nhập mật khẩu.');
      setTimeout(() => {
        this.passwordInputElement.nativeElement.focus();
      }, 0);
      return;
    }
    this.showSpinner();
    try {
      const res = await this.api.login_aicam(this.username, this.password);
      this.hideSpinner();
      if (res.status === 'OK') {
        this.ErrorShowNote = false;
        this.auth.saveUserSessionToCache(res, this.rememberMe);
        this.chkUserData();
        this.cam_status_manager.startSocket(res.token);
      } else {
        this.password = '';
        this.ErrorShowNote = true;
        this.setLoginCounter();
        if (this.loginCounter == ERRORTIMELOGIN) {
          this.btnLogin = true;
          this.ser.showError('Đăng nhập quá 5 lần không thành công, tạm khóa 5 phút!');
          this.initCounter();
          this.ErrorShowNote = false;
        } else
          this.ser.showError('Đăng nhập không thành công ! Lần ' + this.loginCounter);
      }
    } catch (err) {
      console.error('Login error:', err);
      this.hideSpinner();
      this.ser.showError('Đăng nhập không thành công.');
      this.ErrorShowNote = false;
    }
  }

  public async verifyOtp() {
    // console.log(this.otp);
    if (this.otp === '' || this.otp == undefined) {
      this.ser.showWarn('Chưa nhập mã OTP!');
      setTimeout(() => {
        this.otpInputElement.nativeElement.focus();
      }, 0);
      return;
    }
    this.showSpinner();
    try {
      const res = await this.api.verifyOtp(this.username, this.otp);
      this.hideSpinner();
      if (res.code === 1) {

        this.auth.saveUserSessionToCache(res, this.rememberMe);
        this.chkUserData();
        this.cam_status_manager.startSocket(res.data.token);
      } else {
        this.ser.showError('Xác thực OTP không thành công.');
      }
    } catch (err) {
      console.error('Verify OTP error:', err);
      this.hideSpinner();
      this.ser.showError('Xác thực OTP không thành công.');
    }
  }
  setLoginCounter() {
    this.loginCounter += 1;
    let Counter = {}
    const tam = (this.appConfig.isPersistentData ? localStorage : sessionStorage).getItem(CACHE_LOGIN_COUNTER);
    const sTime = JSON.parse(tam);
    if (sTime != null) {
      Counter = {
        startTime: this.startTimeLogin.toString(),
        counter: this.loginCounter.toString()
      };
      (this.appConfig.isPersistentData ? localStorage : sessionStorage).setItem(CACHE_LOGIN_COUNTER, JSON.stringify(Counter));
    }
    else {
      this.startTimeLogin = moment(new Date());
      Counter = {
        startTime: this.startTimeLogin.toString(),
        counter: this.loginCounter.toString()
      }
      localStorage.setItem(CACHE_LOGIN_COUNTER, JSON.stringify(Counter));
      this.initCounterUp();
    }

    if (this.loginCounter % ERRORTIMELOGIN === 0) {
      this.counter = 30 * (Math.pow(2, (this.loginCounter / ERRORTIMELOGIN) - 1));
    }
  }
  initCounter() {
    //this.intervalTimer=false;
    this.timeLeft = TIMER;
    this.intervalTimer = setInterval(() => {
      if (this.timeLeft > 0) {
        this.time = false;
        this.timeLeft--;
      }
      else {
        clearInterval(this.intervalTimer);
        this.time = true;
        this.btnLogin = false;
        this.loginCounter = 0;
        (this.appConfig.isPersistentData ? localStorage : sessionStorage).clear();
      }
    }, 1000);
  }
  initCounterUp() {
    let ti: number = 0;
    this.ontervalTimer = setInterval(() => {
      if (ti < TIMER) {
        ti++;
      }
      else {
        clearInterval(this.ontervalTimer);
        this.loginCounter = 0;
        localStorage.clear();
        this.ErrorShowNote = false;
      }
    }, 1000);
  }
  public async resetPassword() {
    if (this.username.trim() === '') {
      this.ser.showWarn('Chưa nhập tên đăng nhập.');
      setTimeout(() => {
        this.usernameInputElement.nativeElement.focus();
      }, 0);
      return;
    }

    this.showSpinner();

    try {
      const res = await this.api.resetPassword(this.username);

      this.hideSpinner();

      if (res.code === 1) {
        this.ser.showSuccess('Mã OTP xác nhận đặt lại mật khẩu đã được gửi đến email ');
        this.showResetPassOTP = true;
      } else {
        this.ser.showError('Gửi mã OTP reset mật khẩu không thành công.');
      }
    } catch (err) {
      console.error('Reset password error:', err);
      this.hideSpinner();
      this.ser.showError('Gửi mã OTP reset mật khẩu không thành công.');
    }
  }

  public async verifyResetPassword() {
    if (this.reset_otp.trim() === '') {
      this.ser.showWarn('Chưa nhập mã OTP.');
      setTimeout(() => {
        this.reset_otpInputElement.nativeElement.focus();
      }, 0);
      return;
    }

    this.showSpinner();

    try {
      const res = await this.api.verifyResetPassOtp(this.username, this.reset_otp, 'reset-password');

      this.hideSpinner();

      if (res.code === 1) {
        this.ser.showSuccess('Mật khẩu mới đã được gửi đến số điện thoại và email của bạn.');
        this.showResetPassOTP = false;
        this.showResetPass = false;
        this.reset_otp = ''
        setTimeout(() => {
          this.usernameInputElement.nativeElement.focus();
        }, 0);
      } else {
        this.ser.showError('Đặt lại mật khẩu không thành công.');
      }
    } catch (err) {
      console.error('Reset password error:', err);
      this.hideSpinner();
      this.ser.showError('Đặt lại mật khẩu không thành công.');
    }
  }

  public showResetPasswordPane() {
    this.showResetPass = true;

    setTimeout(() => {
      this.usernameInputElement.nativeElement.focus();
    }, 0);
  }

  public showLoginPane() {
    this.showResetPass = false;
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
  private getItemInfo() {
    CACHE_USER_INFO
  }

  ngOnDestroy() {
    if (this.intervalTimer) {
      clearInterval(this.intervalTimer);
      this.btnLogin = false;
    }
    if (this.subscription) {
      this.subscription.forEach(subscription => { subscription.unsubscribe() });
    }
  }
  compareTime(sTime: any) {
    // let startTime = moment(new Date());
    let kq: boolean = false;
    let currentTime = moment(new Date());
    let timeS = sTime.add(5, 'minutes');
    // console.log('timeS : ', timeS, currentTime);
    if (timeS.isAfter(currentTime)) {
      //  console.log('abc:', true);
      kq = true;
    }
    return kq;
  }


  onShowDieuKhoan() {
    let tua = 'Điều khoản khách hàng';
    const tamData: any = [];
    let tam = {
      title: tua,
      data: tamData,
      btn_title: 'Lưu',
      shape: 'check',
      shapeTitle: 'world',
      isReview: false
    }
    this.dieukhoanApp.open(tam);
  }
  async chkUserData() {

    if (this.auth.userInfo.userData?.acceptCutomer) {
      this.router.navigate(['dashboard/display-cam']);
    } else {
      this.onShowDieuKhoan();
    }
  }
  async updateUserInfo() {
    if (this.auth?.userInfo?.userData) {
      this.auth.userInfo.userData['acceptCutomer'] = true;
      this.auth.updateUserInfoInCache(this.auth.userInfo, this.auth.userRoles);
    }
    this.ser.showSuccess('Khách hàng đã đồng ý với các điều khoản!');

  }
  goBack() {
    this.showOtp = false;
  }
  goBackFromResetOTP() {
    this.showResetPassOTP = false;
    this.showResetPass = false;
  }
  onOK(e) {
    console.log(e);
    if (e) {
      this.updateUserInfo();
      this.router.navigate(['dashboard/display-cam']);
    }
    else {
      this.router.navigate(['/login']);
    }

  }
}
