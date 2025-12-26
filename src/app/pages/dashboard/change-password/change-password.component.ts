import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AppConfigService } from 'src/app/services/app-config.service';
import { AuthService } from 'src/app/services/auth.service';

function passwordMatchValidator(password: string): ValidatorFn {
  return (control: FormControl) => {
    console.log(control)
    if (!control || !control.parent) {
      return null;
    }
    return control.parent.get(password).value === control.value ? null : { mismatch: true };
  };
}

function isPasswordInTheRightFormat(password: string): ValidatorFn {
  return (control: FormControl) => {
    console.log(control)
    if (!control || !control.parent) {
      return null;
    }

    let pattern = new RegExp(
      "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[-+_!@#$%^&*.,?]).+$"
    );

    // If the string is empty or does not meet the minimum
    // then print No
    if (!control.parent.get(password).value || control.parent.get(password).value.length === 0 || control.parent.get(password).value.length < 10) {
      return { wrongformat: true };
    }
    // Print Yes If the string matches
    // with the Regex
    if (pattern.test(control.parent.get(password).value)) {
      return null;
    } else {
      return { wrongformat: true };
    }

  };
}

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css']
})
export class ChangePasswordComponent implements OnInit {
  username: string;
  MatKhauForm: FormGroup;
  isChangePassFirstTimeNeeded = false;
  constructor(private fb: FormBuilder,
    private api: ApiService, private ser: ShareDataService
    , private auth: AuthService, private router: Router, private appConfig: AppConfigService) {

    if (this.appConfig.isCheckFirstTimeChangePass) {
      if ((this.auth.userInfo.userData?.changedPasswordFirstTime == null) ||
        (this.auth.userInfo.userData?.changedPasswordFirstTime != null && !this.auth.userInfo.userData?.changedPasswordFirstTime)) {
        //kiem tra xem da doi tk lan dau hay chua
        this.isChangePassFirstTimeNeeded = true;
      }
    }

    this.MatKhauForm = this.fb.group({
      matKhauCu: ['', [
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(24)
      ]],
      matKhauMoi: ['', [
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(24),
        isPasswordInTheRightFormat('matKhauMoi'),
      ]],
      matKhauMoi2: ['', [
        Validators.required,
        // Validators.minLength(8),
        // Validators.maxLength(24),
        passwordMatchValidator('matKhauMoi'),
      ]],
    })
  }

  ngOnInit(): void {
    //  console.log(this.auth.userInfo);
    this.username = this.auth.userInfo.userId;
  }
  async onchange() {
    let oldPassword = this.MatKhauForm.controls.matKhauCu.value;
    let newPassword = this.MatKhauForm.controls.matKhauMoi.value;
    let userName = this.auth.userInfo.userId;
    //  console.log(oldPassword, newPassword, userName);
    try {
      let res = await this.api.changePassword(userName, oldPassword, newPassword);
      console.log(res)
      if (res.code === 1) {
        // this.TheResult.push('true');
        this.ser.showSuccess('Đổi mật khẩu thành công!');
        //Kiem tra xem day co phai truong hop doi matkhau lan dau tien hay ko, neu co thi update user
        this.updateUserInfo();
        this.logOut();
      } else {
        this.ser.showWarn(res.msg != null ? res.msg : 'Không đổi được mật khẩu!');
        // console.log(res.msg);
      }
    }
    catch (er) {
      console.log(er);
    }
  }
  private async logOut() {
    // console.log('Logout clicked');
    try {
      await this.api.logout(this.username, this.auth.userInfo.token);
    } catch (err) {
      console.log(JSON.stringify(err));
    } finally {
      this.auth.clearCache();
      this.router.navigate(['login']);
    }
  }
  closeForm() {
    this.router.navigate(['home']);
  }

  async updateUserInfo() {

    let tmpUserData = this.auth.userInfo.userData;
    tmpUserData['changedPasswordFirstTime'] = true;

    let res: any;
    let user: string = this.auth.userInfo.userId;
    let ten: string = this.auth.userInfo.name;
    let sodt: string = this.auth.userInfo.phoneNumber;
    let email: string = this.auth.userInfo.email;
    let donvi: string = this.auth.userInfo.orgId;
    let vaitro: any = [];//= this.auth.userRoles;
    let ngaysinh: string = this.auth.userInfo.birthday;
    let tinhtrang: string = this.auth.userInfo.status;
    let userData: string = JSON.stringify(tmpUserData);
    vaitro = [...new Set(this.auth.userRoles.map((c: any) => c.roleId).flat())];
    console.log(user, ten, sodt, email, donvi, vaitro, ngaysinh, userData, tinhtrang);

    try {
      res = await this.api.createOrUpdateUser(user, ten, sodt, email, donvi, vaitro, ngaysinh, userData, tinhtrang);
      console.log(res)
      if (res.code === 1) {
        console.log('Đổi mk lần đầu đã ghi nhận')
      }
    }
    // }
    catch (er) {
      this.ser.showError('Lỗi: ' + er);
    }
  }


}
