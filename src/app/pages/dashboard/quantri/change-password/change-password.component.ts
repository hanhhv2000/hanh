import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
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

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css']
})
export class ChangePasswordComponent implements OnInit {
  username: string;
  MatKhauForm: FormGroup;
  constructor(private fb: FormBuilder,
    private api: ApiService, private ser: ShareDataService
    , private auth: AuthService, private router: Router,) {
    this.MatKhauForm = this.fb.group({
      matKhauCu: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(24)
      ]],
      matKhauMoi: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(24)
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
        this.logOut();
      } else {
        this.ser.showWarn('Không đổi được mật khẩu!');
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
}
