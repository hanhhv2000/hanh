import { Component, Inject, OnInit } from '@angular/core';
import { ClrDialogRef, CLR_DIALOG_DATA } from 'clr-dialog';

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

  constructor(@Inject(CLR_DIALOG_DATA) public data, public dialogRef: ClrDialogRef<CapnhatDonviComponent>) {
    this.content = data.content;
  }

  ngOnInit(): void {
    console.log(this.content)
    if (this.content.data.length == 0) {
      this.title = 'Thêm mới đơn vị';
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.status = 'không hoạt động';
      this.toggleTwo = false;
      // ./ this.parentCode = this.content.prCode;
    }
    this.content.prCode.forEach((d, idx) => {
      this.parentCode.push({ Value: idx, Text: d })
    })
    console.log(this.parentCode)
  }
  getdata() {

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
    //  input = input 
    // console.log(String.fromCharCode(num.charCode), input);
    if (!reg.test(input) || input.length > 8) {
      num.preventDefault();
    }

  }
  onchkNum(num: any) {
    console.log(num.target.value)
    let input = num.target.value;
    if (input > 108) {
      this.err = 'số lớn hơn 108'
      //num.target.value = '';
    }
    else if (input < 105) {
      this.err = 'số nhỏ hơn 105'
      //num.target.value = '';
    }
    else
      this.err = '';

    // console.log(this.err)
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
      //  num.target.value = '';
    }
    else if (input < 10) {
      this.errVido = 'số nhỏ hơn 10'
      // num.target.value = '';
    }
    else
      this.errVido = '';

    // console.log(this.err)
  }
}
