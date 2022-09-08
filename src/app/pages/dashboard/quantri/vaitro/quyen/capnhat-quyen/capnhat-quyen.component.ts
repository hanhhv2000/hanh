import { Component, Inject, OnInit } from '@angular/core';
import { CLR_DIALOG_DATA } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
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
  errVido: string = '';
  parentCode: any = [];
  selectedCode: any;
  selected: any;
  quyen: string;
  TheResult: string = 'true';
  selectedOption: string;
  constructor(@Inject(CLR_DIALOG_DATA) public data, private toast: ToastrService, private api: ApiService) {
    this.content = data.content;
  }

  ngOnInit(): void {
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // this.status = 'không hoạt động';
      this.quyen = 'false';
      //  this.toggleTwo = false;
      // this.content.prCode.forEach((d, idx) => {
      //   this.parentCode.push({ Value: idx, Text: d })
      // })
      // this.selectedCode = this.parentCode[0].Text;
      this.selected = {
        maQuyen: '',
        tenQuyen: '',
        kieu: '',
        API: '',

      }
    } else {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyen = 'disabled'
      // this.toggleTwo = this.content.data.status;
      // this.status = this.toggleTwo == true ? 'hoạt động' : 'không hoạt động';
      // this.content.prCode.forEach((d, idx) => {
      //   // if(d.parentCode == this.content.data.parentCode)
      //   this.parentCode.push({ Value: idx, Text: d })
      // });
      // this.selectedCode = this.content.data.parentCode;
      this.selected = {
        maQuyen: this.content.data.permissionId,
        tenQuyen: this.content.data.permissionDescription,
        api: this.content.data.api == null ? null : this.content.data.api,
        kieu: this.content.data.assetType == null ? null : this.content.data.assetType,
        // vido: this.content.data.lat == null ? null : this.content.data.lat,
      }
    }

    console.log(this.selected)
  }
  async setData() {
    //let parentcode = this.selectedCode == '' ? this.parentCode[0].Text : this.selectedCode;
    console.log(this.selected);
    let res: any;
    // let str: string = '';
    try {
      if (this.title == 'Thêm mới quyền') {
        if (this.onchkData() == '') {
          res = await this.api.createPermission(this.selected.maQuyen, this.selected.tenQuyen, this.selected.api, this.selected.kieu);
          // str = 'Thêm mới thành công!';
          if (res.code === 1) {
            this.toast.success('Thêm mới thành công!', 'Thông báo', {
              tapToDismiss: true
            });
            this.TheResult = 'true';
          }
        }
        else {
          this.toast.warning('Thông báo :' + this.onchkData(), 'Thông báo', {
            tapToDismiss: true
          });
          this.TheResult = 'false';
        }

      } else {
        if (this.onchkData() == '') {
          res = await this.api.updatePermission(this.selected.maQuyen, this.selected.tenQuyen, this.selected.api, this.selected.kieu);
          //str = 'Cập nhật thành công!';
          if (res.code === 1) {
            this.toast.success('Cập nhật thành công!', 'Thông báo', {
              tapToDismiss: true
            });
            this.TheResult = 'true';
          }
        }
        else {
          this.toast.warning('Thông báo :' + this.onchkData(), 'Thông báo', {
            tapToDismiss: true
          });
          this.TheResult = 'false';
        }
      }

    }
    catch (er) {
      this.toast.error('Lỗi: ' + er, 'Lỗi', {
        tapToDismiss: true
      });
      this.TheResult = 'false';
    }
  }
  private onchkData() {
    let s: string = '';
    if (this.selected.maQuyen == '')
      s = 'Chưa nhập mã quyền ';

    return s;
  }
  onChange() {
    console.log(this.toggleTwo, this.status)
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
    console.log(num.target.value)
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
