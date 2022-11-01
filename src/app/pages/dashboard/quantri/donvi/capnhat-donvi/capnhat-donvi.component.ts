import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClrDialogRef, CLR_DIALOG_DATA } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-capnhat-donvi',
  templateUrl: './capnhat-donvi.component.html',
  styleUrls: ['./capnhat-donvi.component.css']
})
export class CapnhatDonviComponent implements OnInit {
  content: any;
  title = 'Cập nhật đơn vị';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  toggleTwo: boolean = true;
  err: string = '';
  errVido: string = '';
  parentCode: any = [];
  selectedCode: any;
  selected: any;
  donvi: string;
  TheResult: string = 'true';
  selectedOption: string;
  donviForm: FormGroup;
  modal: boolean = true;
  constructor(private fb: FormBuilder, @Inject(CLR_DIALOG_DATA) public data, private ser: ShareDataService, public dialogRef: ClrDialogRef<CapnhatDonviComponent>, private api: ApiService) {
    this.content = data.content;
    this.donviForm = this.fb.group({
      donviCha: ['', [
        Validators.required,
        // Validators.minLength(3),
        // Validators.maxLength(12)
      ]],
      maDonVi: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(12),
      ]],
      tenDonVi: ['', [
        Validators.required,
        Validators.maxLength(45),
      ]],

      diachi: ['', [
        // Validators.required,
        Validators.maxLength(45),
        // Validators.pattern('^((\\+91-?)|0)?[0-9]{10}$'),
        // passwordMatchValidator('password')
      ]],
      kinhdo: ['', [
        // Validators.required,
        Validators.min(102),
        Validators.max(110),
        // Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$'),

        // passwordMatchValidator('password')
      ]],
      vido: ['', [
        Validators.min(8),
        Validators.max(24),
      ]],
      tinhtrang: ['', []],
    })

  }

  ngOnInit(): void {
    //  console.log(this.content)
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.status = 'hoạt động';
      // this.donvi = 'false';
      this.toggleTwo = true;
      this.content.prCode.forEach((d, idx) => {
        this.parentCode.push({ Value: idx, Text: d })
      })
      this.selectedCode = this.parentCode[0].Text;
      // console.log(this.content.prCode, this.parentCode);
      this.donviForm.controls.donviCha.setValue('');
      this.donviForm.controls.maDonVi.setValue('');
      this.donviForm.controls.tenDonVi.setValue('');
      this.donviForm.controls.diachi.setValue('');
      this.donviForm.controls.kinhdo.setValue('');
      this.donviForm.controls.vido.setValue('');
      this.donviForm.controls.tinhtrang.setValue(this.toggleTwo);
      // this.selected = {
      //   maDonVi: '',
      //   tenDonVi: '',
      //   diachi: '',
      //   kinhdo: '',
      //   vido: '',
      // }
    } else {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // this.donvi = 'disabled';
      this.donviForm.get('maDonVi').disable();
      this.toggleTwo = this.content.data.status;
      this.status = this.toggleTwo == true ? 'hoạt động' : 'không hoạt động';
      this.content.prCode.forEach((d, idx) => {
        // if(d.parentCode == this.content.data.parentCode)
        this.parentCode.push({ Value: idx, Text: d })
      });
      // console.log(this.content.prCode, this.parentCode, this.content.data.parentCode)
      this.selectedCode = this.content.data.parentCode;

      this.donviForm.controls.donviCha.setValue(this.content.data.parentCode);
      this.donviForm.controls.maDonVi.setValue(this.content.data.orgId);
      this.donviForm.controls.tenDonVi.setValue(this.content.data.orgDescription);
      this.donviForm.controls.diachi.setValue(this.content.data.address == null ? null : this.content.data.address);
      this.donviForm.controls.kinhdo.setValue(this.content.data.lng == null ? null : this.content.data.lng);
      this.donviForm.controls.vido.setValue(this.content.data.lat == null ? null : this.content.data.lat);
      this.donviForm.controls.tinhtrang.setValue(this.content.data.status);
      // this.selected = {
      //   maDonVi: this.content.data.orgId,
      //   tenDonVi: this.content.data.orgDescription,
      //   diachi: this.content.data.address == null ? null : this.content.data.address,
      //   kinhdo: this.content.data.lng == null ? null : this.content.data.lng,
      //   vido: this.content.data.lat == null ? null : this.content.data.lat,
      // }
    }

    // console.log(this.selectedCode)
  }
  async setData() {
    let parentcode = this.donviForm.controls.donviCha.value;

    // console.log(parentcode);
    let res: any;
    let maDonVi = this.donviForm.controls.maDonVi.value;
    let tenDonVi = this.donviForm.controls.tenDonVi.value;
    let diachi = this.donviForm.controls.diachi.value;
    let kinhdo = this.donviForm.controls.kinhdo.value == null ? null : this.donviForm.controls.kinhdo.value.toString();
    let vido = this.donviForm.controls.vido.value == null ? null : this.donviForm.controls.vido.value.toString();
    if (!this.ser.checkIfAllControlsAreValid(this.donviForm)) {
      this.ser.showInfo("Kiểm tra dữ liệu nhập !");
    }
    else {
      try {
        if (this.title == 'Thêm mới đơn vị') {
          res = await this.api.createOrganization(maDonVi, parentcode, tenDonVi, diachi, vido, kinhdo);
          // str = 'Thêm mới thành công!';
          if (res.code === 1) {
            this.ser.showSuccess('Thêm mới thành công!');
            this.modal = false;
            this.ser.transferData('InsertDonvi', true);
          }
          else {
            this.ser.showWarn('Thêm mới không thành công! ');
            this.modal = true;
          }
        } else {
          res = await this.api.updateOrganization(maDonVi, parentcode, tenDonVi, diachi, vido, kinhdo, this.status);
          //str = 'Cập nhật thành công!';
          if (res.code === 1) {
            this.ser.showSuccess('Cập nhật thành công!');
            this.modal = false;
            this.ser.transferData('InsertDonvi', true);
          }
          else {
            this.ser.showWarn('Cập nhật không thành công! ');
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
    if (this.selected.maDonVi == '')
      s = 'Chưa nhập mã đơn vị ';
    else if (this.err !== '')
      s += ' nhập sai kinh độ';
    else if (this.errVido !== '')
      s += ' nhập sai vĩ độ';
    return s;
  }
  onChange() {
    // console.log(this.toggleTwo, this.status)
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
  onchkNumVido(num: any) {
    // console.log(num.target.value)
    let input = num.target.value;
    if (input > 12) {
      this.errVido = 'Số lớn hơn 12'
    }
    else if (input < 10 && input > 0) {
      this.errVido = 'Số nhỏ hơn 10'
    }
    else
      this.errVido = '';
  }
  selectOption(e) {
    // console.log(e)
    this.selectedCode = e;

  }
}
