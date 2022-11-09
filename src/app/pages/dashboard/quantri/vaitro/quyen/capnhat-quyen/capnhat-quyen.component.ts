import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CLR_DIALOG_DATA } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-capnhat-quyen',
  templateUrl: './capnhat-quyen.component.html',
  styleUrls: ['./capnhat-quyen.component.css']
})
export class CapnhatQuyenComponent implements OnInit {
  content: any;
  title = 'Cập nhật đơn vị';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  toggleTwo: boolean;
  err: string = '';
  modal: boolean = true;
  parentCode: any = [];
  selectedCode: any;
  selected: any;
  quyen: string;
  TheResult: string = 'true';
  selectedOption: string;
  quyenForm: FormGroup;
  constructor(private fb: FormBuilder, @Inject(CLR_DIALOG_DATA) public data, private ser: ShareDataService, private api: ApiService) {
    this.content = data.content;
    this.quyenForm = this.fb.group({
      maQuyen: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(12)
      ]],
      tenQuyen: ['', [
        Validators.required,
        Validators.maxLength(45),
      ]],
      api: ['', [
        Validators.required,
        Validators.maxLength(60),
      ]],

      modelControl: ['', [
        Validators.required,

      ]],

    })
  }

  ngOnInit(): void {
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // this.status = 'không hoạt động';
      // this.quyen = 'false';
      this.quyenForm.controls.maQuyen.setValue('');
      this.quyenForm.controls.tenQuyen.setValue('');
      this.quyenForm.controls.api.setValue('');
      this.quyenForm.controls.modelControl.setValue('');

      // this.selected = {
      //   maQuyen: '',
      //   tenQuyen: '',
      //   kieu: 'api',
      //   API: '',
      // }
    } else {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // this.quyen = 'disabled'
      this.quyenForm.get('maQuyen').disable();

      this.quyenForm.controls.maQuyen.setValue(this.content.data.permissionId);
      this.quyenForm.controls.tenQuyen.setValue(this.content.data.permissionDescription);
      this.quyenForm.controls.api.setValue(this.content.data.api);
      this.quyenForm.controls.modelControl.setValue(this.content.data.assetType);
      // this.selected = {
      //   maQuyen: this.content.data.permissionId,
      //   tenQuyen: this.content.data.permissionDescription,
      //   api: this.content.data.api == null ? null : this.content.data.api,
      //   kieu: this.content.data.assetType == null ? null : this.content.data.assetType,
      //   // vido: this.content.data.lat == null ? null : this.content.data.lat,
      // }
    }

    // console.log(this.content)
  }
  async setData() {

    let res: any;
    let maQuyen = this.quyenForm.controls.maQuyen.value;
    let tenQuyen = this.quyenForm.controls.tenQuyen.value;
    let api = this.quyenForm.controls.api.value;
    let kieu = this.quyenForm.controls.modelControl.value;

    if (!this.ser.checkIfAllControlsAreValid(this.quyenForm)) {
      this.ser.showInfo("Vui lòng kiểm tra dữ liệu đã nhập !");
      this.modal = true;
    } else {
      try {
        if (this.title == 'Thêm mới quyền') {
          res = await this.api.createPermission(maQuyen, tenQuyen, api, kieu);
          if (res.code === 1) {
            this.ser.showSuccess('Thêm mới thành công!');
            this.modal = false;
            this.ser.transferData('InsertQuyen', true);
          }
          else {
            this.ser.showWarn('Thêm mới không thành công ' + res.msg);
            this.modal = true;
          }

        } else {
          res = await this.api.updatePermission(maQuyen, tenQuyen, api, kieu);
          if (res.code === 1) {
            this.ser.showSuccess('Cập nhật thành công!');
            this.modal = false;
            this.ser.transferData('InsertQuyen', true);

          }
          else {
            this.ser.showWarn('Cập nhật không thành công ' + res.msg);
            this.modal = true;
          }
        }

      }
      catch (er) {
        this.ser.showError('Lỗi: ' + er);
        this.modal = true;
      }
    }
  }
  private onchkData() {
    let s: string = '';
    if (this.selected.maQuyen == '')
      s = 'Chưa nhập mã quyền ';

    return s;
  }
  onChange() {
    //console.log(this.toggleTwo, this.status)
    this.toggleTwo = !this.toggleTwo;
    if (this.toggleTwo)
      this.status = 'hoạt động';
    else
      this.status = 'không hoạt động';
  }
  decimalFilter(num: any) {
    const reg = /^-?\d*(\.\d{0,4})?$/;
    let input = num.target.value + String.fromCharCode(num.charCode);;
    if (!reg.test(input) || input.length > 8) {
      num.preventDefault();
    }

  }
  onchkNum(num: any) {
    let input = num.target.value;
    if (input > 108) {
      this.err = 'Số lớn hơn 108'
    }
    else if (input < 105 && input > 0) {
      this.err = 'Số nhỏ hơn 105'
    }
    else
      this.err = '';
    //  console.log(input)
  }
  decimalFilterVido(num: any) {
    const reg = /^-?\d*(\.\d{0,4})?$/;
    let input = num.target.value + String.fromCharCode(num.charCode);;
    if (!reg.test(input) || input.length > 7) {
      num.preventDefault();
    }
  }
  // onchkNumVido(num: any) {
  //   console.log(num.target.value)
  //   let input = num.target.value;
  //   if (input > 12) {
  //     this.errVido = 'Số lớn hơn 12'
  //   }
  //   else if (input < 10 && input > 0) {
  //     this.errVido = 'Số nhỏ hơn 10'
  //   }
  //   else
  //     this.errVido = '';
  // }
  selectOption(e) {
    // console.log(e)
    this.selectedCode = e;

  }

}
