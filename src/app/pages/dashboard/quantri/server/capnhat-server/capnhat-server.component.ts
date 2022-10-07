import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { ClrDialogService, CLR_DIALOG_DATA } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';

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
  selector: 'app-capnhat-server',
  templateUrl: './capnhat-server.component.html',
  styleUrls: ['./capnhat-server.component.css']
})
export class CapnhatServerComponent implements OnInit {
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
  orgList: any = []
  orgSelected: any = [];
  options: string;
  focusSelectGroup: boolean;
  constructor(private fb: FormBuilder, @Inject(CLR_DIALOG_DATA) public data, private ser: ShareDataService, private api: ApiService, private _clrDialogService: ClrDialogService) {
    this.content = data.content;
    this.signUpForm = this.fb.group({
      ma: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(12)
      ]],
      Ten: ['', [
        Validators.required,
        // Validators.minLength(3),
        Validators.maxLength(45)
      ]],
      Mota: ['', [
        // Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      IP: ['', [
        Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      port: ['', [
        Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      portHls: ['', [
        Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      portVideo: ['', [
        Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      portMjpeg: ['', [
        Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      portWs: ['', [
        Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      domain: ['', [
        Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
    });
  }

  ngOnInit(): void {
    this.GetInfo();
    this.refresh_Org();
  }
  GetInfo() {
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyen = 'false';
      // this.refresh_Org().then(ax => {
      //   this.selectedDonvi = this.don_vi[0].Value;
      // })

      //  console.log(this.don_vi)
      this.selected = {
        ma: '',
        Ten: '',
        Mota: '',
        domain: '',
        ip: '',
        port: '',
        portHls: '',
        portVideo: '',
        portMjpeg: '',
        portWs: '',
        portPtz: '',
        cameraIds: [],
      }
    } else {

      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyen = 'false'
      this.selected = {
        ma: this.content.data.camGroupId,
        ten: this.content.data.camGroupName,
        Mota: this.content.data.camGroupDescription,
        cameraIds: this.content.data.cameraList
      }

    }
    // this.getColorClass();
    console.log(this.selected);
  }
  async refresh_Org() {
    const res = await this.api.getAllOrganizations();
    console.log(res);
    this.orgList = res.data;
    // this.orgList.forEach(el => {
    //   if (el.status == 'hoạt động') {
    //     el.status = true;
    //     this.prCode.push(el.parentCode);
    //   }
    //   else {
    //     el.status = false;
    //   }
    // });
    //  console.log(this.prCode);
    // this.pCode = this.prCode.filter(this.onlyUnique);
    // this.pCode.sort();
    // this.pCode.reverse();
    // console.log(this.orgList);
  }
  async setData() {
    let res: any;
    try {
      if (this.onchkData() === '') {
        res = await this.api.createCameraGroup(this.selected.tenNhom, this.selected.Mota);
        console.log(res)
        if (res.code === 1) {
          if (this.title == 'Thêm mới nhóm camera') {

            this.TheResult.push('true');
            this.ser.showSuccess('Thêm mới thành công!');
            // }


          } else {

            this.TheResult.push('true');
            this.ser.showSuccess('Cập nhật thành công!');


          }
        } else
          this.ser.showWarn('Không cập nhật được tới database!');
      }
      else {
        this.TheResult.push('false');
        // this.ser.showInfo(this.onchkData());
      }
    }
    catch (er) {
      this.ser.showError('Lỗi: ' + er);
    }
  }
  private onchkData() {
    let s: string = '';
    if (this.selected.tenNhom === '') {
      s = 'Chưa nhập tên nhóm';
      // else if (!this.chkEmail(this.selected.email)) {
      //   if (s === '')
      //     s = 'Email chưa chuẩn!';
      //   else
      //     s = s + ', Email chưa chuẩn!'

    }

    return s;
  }
  selectionChanged(e) {
    console.log(e);
  }
}
