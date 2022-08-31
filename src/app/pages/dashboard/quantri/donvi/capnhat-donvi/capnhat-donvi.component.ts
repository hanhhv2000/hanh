import { Component, Inject, OnInit } from '@angular/core';
import { ClrDialogRef, CLR_DIALOG_DATA } from 'clr-dialog';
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
  toggleTwo: boolean;
  err: string = '';
  errVido: string = '';
  parentCode: any = [];
  selectedCode: any;
  selected: any;

  constructor(@Inject(CLR_DIALOG_DATA) public data, public dialogRef: ClrDialogRef<CapnhatDonviComponent>, private api: ApiService) {
    this.content = data.content;
  }

  ngOnInit(): void {
    //  console.log(this.content)
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.status = 'không hoạt động';
      this.toggleTwo = false;
      this.content.prCode.forEach((d, idx) => {
        this.parentCode.push({ Value: idx, Text: d })
      })
      this.selected = {
        maDonVi: '',
        tenDonVi: '',
        diachi: '',
        kinhdo: '',
        vido: '',
      }
    } else {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;

      this.toggleTwo = this.content.data.status;
      this.status = this.toggleTwo == true ? 'hoạt động' : 'không hoạt động';
      this.content.prCode.forEach((d, idx) => {
        // if(d.parentCode == this.content.data.parentCode)
        this.parentCode.push({ Value: idx, Text: d })
      });
      this.selectedCode = this.content.data.parentCode;
      this.selected = {
        maDonVi: this.content.data.orgId,
        tenDonVi: this.content.data.orgDescription,
        diachi: this.content.data.address == null ? null : this.content.data.address,
        kinhdo: this.content.data.lng == null ? null : this.content.data.lng,
        vido: this.content.data.lat == null ? null : this.content.data.lat,
      }
    }

    //  console.log(this.selected)
  }
  async setData() {
    // async refresh_Org() {
    // const res = await this.api.createOrganization(organizationId, parentCode, description,address,lat,lng);
    // console.log(res);
    // this.orgName = res['data'];
    // this.orgName.forEach(el => {
    //   if (el.status == 'hoạt động') {
    //     el.status = true;
    //     this.prCode.push(el.parentCode);
    //   }
    //   else {
    //     el.status = false;
    //   }
    // });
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
      this.err = 'số lớn hơn 108'
    }
    else if (input < 105) {
      this.err = 'số nhỏ hơn 105'
    }
    else
      this.err = '';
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
      this.errVido = 'số lớn hơn 12'
    }
    else if (input < 10) {
      this.errVido = 'số nhỏ hơn 10'
    }
    else
      this.errVido = '';
  }
}
