import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
// import { CamStatusManagerService } from 'src/app/services/cam-status-manager.service';
import moment from 'moment';

import { Subscription } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { AppConfigService } from '../../services/app-config.service';
import { AuthService } from '../../services/auth.service';
import { CamStatusManagerService } from '../../services/cam-status-manager.service';
import { ShareDataService } from '../../services/share-data.service';
import { DieukhoanComponent } from '../../shared/components/dieukhoan/dieukhoan.component';
import { environment } from '../../../environments/environment';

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
  @ViewChild('txtUsername') usernameInputElement!: ElementRef<HTMLInputElement>;
  @ViewChild('txtPassword') passwordInputElement!: ElementRef<HTMLInputElement>;
  // @ViewChild('txtOtp') otpInputElement: ElementRef;
  // @ViewChild('txtResetOtp') reset_otpInputElement: ElementRef;
  @ViewChild('dieukhoanApp') dieukhoanApp!: DieukhoanComponent;
  reset_otp = ''
  appTitle: string = '';
  customerName: string = '';
  username: string = '';
  password: string = '';
  rememberMe: boolean = false;
  otp: string = '';
  showOtp: boolean = false;
  showResetPass: boolean = false;
  showResetPassOTP: boolean = false;
  spinnerVisible: boolean = false;
  loginCounter: number = 0;
  counter: number = 0;
  intervalTimer: any;
  ontervalTimer: any;
  btnLogin: boolean = false;
  timeLeft: number = 0;
  time = true;
  startTimeLogin: any;
  ErrorShowNote: boolean = false;
  subscription: Subscription[] = [];
  title: string = '';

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
      }
    }));
  }

  ngOnInit(): void {
    console.log('Login component init');
    if (this.auth.userInfo) {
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
          this.auth.userToLogout = '';
          this.auth.tokenToLogout = '';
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


  setLoginCounter() {
    this.loginCounter += 1;
    let Counter = {}
    const tam = (this.appConfig.isPersistentData ? localStorage : sessionStorage).getItem(CACHE_LOGIN_COUNTER);
    const sTime = tam ? JSON.parse(tam) : null;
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
        // localStorage.clear();
        this.ErrorShowNote = false;
      }
    }, 1000);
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
    if (timeS.isAfter(currentTime)) {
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
    if (!this.auth.userInfo?.rememberMe) {
      const t = this.auth.userInfo?.userId || '';
      this.checkDieukhoan(t).then(r => {
        if (!r)
          this.onShowDieuKhoan();
        else
          this.router.navigate(['dashboard/display-cam']);
      });


    }
    else
      this.router.navigate(['dashboard/display-cam']);

  }
  async updateUserInfo() {
    if (this.auth?.userInfo?.rememberMe == false) {
      this.auth.userInfo.rememberMe = true;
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
  onOK(e: any) {
    if (e) {
      this.processDieukhoan(true);
    }
  }
  async checkDieukhoan(userId: string): Promise<boolean> {
    try {
      const res = await this.api.checkDieukhoandichvu(userId);
      if (res?.data?.is_accept) {
        return true;
      } else {
        return false;
      }
    }
    catch (er: any) {
      this.ser.showError('Lỗi: ' + (er?.message || er));
      return false;
    }
  }
  async processDieukhoan(dieukhoan: boolean) {
    try {
      const res = await this.api.Dieukhoandichvu(dieukhoan);
      if (res?.data?.is_accept) {
        this.updateUserInfo();
        this.router.navigate(['dashboard/display-cam']);
      } else {
        this.router.navigate(['/login']);
      }
    }
    catch (er: any) {
      this.ser.showError('Lỗi: ' + (er?.message || er));

    }
  }
}
