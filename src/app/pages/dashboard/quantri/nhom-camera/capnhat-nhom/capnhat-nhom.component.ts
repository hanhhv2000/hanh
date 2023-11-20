import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { ClrDialogService, CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { ChoncameraComponent } from '../choncamera/choncamera.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClrForm } from '@clr/angular';

enum ColorClass {
  on = 'status-on',
  off = 'status-off',
}

@Component({
  selector: 'app-capnhat-nhom',
  templateUrl: './capnhat-nhom.component.html',
  styleUrls: ['./capnhat-nhom.component.css']
})
export class CapnhatNhomComponent implements OnInit {
  @ViewChild(ClrForm, { static: false }) clrForm: ClrForm;
  content: any;
  title = '';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  allRoles: any = [];
  selectedCode: any;
  selected: any;
  selectedDonvi: any;
  quyen: string;
  TheResult: any = [];
  selectedOption: string;
  dialogResult: string;
  selectedCam: any = [];
  signUpForm: FormGroup;


  constructor(private fb: FormBuilder, @Inject(CLR_DIALOG_DATA) public data, private ser: ShareDataService, private api: ApiService
    , private _clrDialogService: ClrDialogService,
    private dialogs: ClrDialogRef<CapnhatNhomComponent>) {
    this.content = data.content;
    this.signUpForm = this.fb.group({
      ma: ['', [
        Validators.required,
        Validators.minLength(1),
        Validators.maxLength(100)
      ]],
      Ten: ['', [
        Validators.required,
        Validators.maxLength(200)
      ]],
      id: ['', [
        // Validators.required,
        // Validators.minLength(4),
        // Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
    })
  }
  ngOnInit(): void {
    this.GetInfo();
  }

  GetInfo() {
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyen = 'false';
      this.signUpForm.controls.ma.setValue('');
      this.signUpForm.controls.Ten.setValue('');

    } else {
      console.log(this.content.data)
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyen = 'disabled';
      // this.signUpForm.get('ma').disable();
      // this.signUpForm.controls.id.setValue(this.content.data.camGroupId)
      this.signUpForm.controls.ma.setValue(this.content.data.camGroupName);
      this.signUpForm.controls.Ten.setValue(this.content.data.camGroupDescription);
    }
    this.getColorClass();
  }
  async setData() {
    let res: any;
    const controls = this.signUpForm.controls;
    this.clrForm.markAsTouched();
    if (this.signUpForm.invalid) {
      Object.keys(controls).forEach((controlName) =>
        controls[controlName].markAsTouched()
      );
      this.ser.showInfo("Kiểm tra dữ liệu nhập !");
      return false;
    } else {
      try {
        let ma = this.signUpForm.controls.ma.value;
        let ten = this.signUpForm.controls.Ten.value;
        if (this.title == 'Thêm mới nhóm camera') {
          res = await this.api.createCameraGroup(ma, ten);
          console.log(res)
          if (res.code === 1) {
            this.ser.showSuccess('Thêm mới thành công!');
            this.dialogs.close({ data: true });
          } else
            this.ser.showWarn('Thêm mới không thành công!' + res.msg);
        } else {
          res = await this.api.updateCameraGroup(this.content.data.camGroupId, ma, ten);
          if (res.code === 1) {
            this.ser.showSuccess('Cập nhật thành công!');
            this.dialogs.close({ data: true });
          } else

            this.ser.showWarn('Cập nhật không thành công!' + res.msg);
        }
      }
      catch (er) {
        this.ser.showError('Lỗi: ' + er);
      }
    }
  }
  private onchkData() {
    let s: string = '';
    if (this.selected.tenNhom === '') {
      s = 'Chưa nhập tên nhóm';

    }

    return s;
  }

  formatDateToDate(dat) {
    let d = dat.split("/");
    return new Date(d[1] + '/' + d[0] + '/' + d[2]);
  }

  dateTo2digits(t): string {
    return (t < 10 ? '0' : '') + t;
  }

  chkEmail(e) {
    const regularExpression = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return regularExpression.test(String(e).toLowerCase());
  }
  keyPress(event: any) {
    const pattern = /[0-9\+\-\ ]/;

    let inputChar = String.fromCharCode(event.charCode);
    if (event.keyCode != 8 && !pattern.test(inputChar)) {
      event.preventDefault();
    }
  }

  selectOption(e) {
    // console.log(e)
    this.selected.tinhtrang = e;

  }
  onChonCamera() {
    let tam: any;
    // this.refresh_roles().then(ax => {
    if (this.selected.cameraIds.length > 0) {
      tam = {
        current: this.selected.cameraIds,
        allRoles: this.allRoles
      }
    }
    else {
      tam = {
        current: this.selected.vaitro,
        allRoles: this.allRoles
      }

    }
    // console.log(tam)
    this.openDialog(ChoncameraComponent, tam);
    // });
  }
  openDialog(t: any, s: any) {
    // console.log(this.selected.permission);
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result;
      // console.log(result);
      if (t == ChoncameraComponent) {
        if (this.dialogResult.length > 0)
          this.selectedCam = this.dialogResult;
        else
          this.selectedCam = [];
        //this.getColorClass();
      }

    });
  }
  getColorClass() {
    if (this.selectedCam.length > 0) {
      // console.log('aaa');
      return ColorClass.on;
    }
    else {
      //  console.log('bbb');
      return ColorClass.off;
    }
  }
}
