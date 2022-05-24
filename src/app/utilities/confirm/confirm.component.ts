import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import "@cds/core/alert/register";
import "@cds/core/button/register";
import "@cds/core/modal/register";
import "@cds/core/tag/register";



@Component({
  selector: 'app-confirm',
  templateUrl: './confirm.component.html',
  styleUrls: ['./confirm.component.css']
})
export class ConfirmComponent implements OnInit {

  constructor() { }
  // @Input('openModal') openModal: boolean;
  //@Output() openModal = new EventEmitter<boolean>();
  title: string = 'Thông báo?';
  chuoi: string = 'Bạn có chắc chắn xóa ?';
  @Input() btnText = 'OK!';
  ngOnInit(): void {
  }
  openModal = false;
  open() {
    //this.confirm = true;
    // this.user = Object.create(user); // clone the user (we don't want to modify the original in the dialog)
    console.log('zvfxv');
    // setTimeout(() => {
    //   if (this.autofocus) {
    //     this.autofocus.setFocus();
    //   }
    // }, 0.1);
  }
  // cancel() {
  //   this.onOK.emit(null);
  // }
  // str: string = 'OK';

  // submit() {
  //   this.onOK.emit(true);
  // }

}
