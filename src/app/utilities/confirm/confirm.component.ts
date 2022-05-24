import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import "@cds/core/alert/register";
import "@cds/core/button/register";
import "@cds/core/modal/register";
import "@cds/core/tag/register";
import { fromEvent, Observable, Subscription } from 'rxjs';
//import { Resizable } from 'angular-gridster2';



@Component({
  selector: 'app-confirm',
  templateUrl: './confirm.component.html',
  styleUrls: ['./confirm.component.css']
})
export class ConfirmComponent implements OnInit {

  constructor() { }
  // @Input('openModal') openModal: boolean;
  @Output() onOK = new EventEmitter<boolean>();
  title: string = 'Thông báo?';
  chuoi: string = 'Bạn có chắc chắn xóa ?';
  @Input() btnText = 'OK!';
  @Input() oldname = "";
  resizeObservable$: Observable<Event>;
  resizeSubscription$: Subscription;
  @Output() close = new EventEmitter<string>();
  newname = "";
  insideHTML = `<p>
  abcxyz
</p>`
  s = 'Bạn có chắc chắn xóa ?'
  ngOnInit(): void {
    // this.resizeObservable$ = fromEvent('clr-modal', 'resize')
    // this.resizeSubscription$ = this.resizeObservable$.subscribe(evt => { });
    this.newname = this.oldname;
  }

  openModal = false;
  //btnText = 'OK!';
  open(str: string) {
    this.openModal = true;
    // this.user = Object.create(user); // clone the user (we don't want to modify the original in the dialog)
    console.log(str);
    // setTimeout(() => {
    //   if (this.autofocus) {
    //     this.autofocus.setFocus();
    //   }
    // }, 0.1);
  }
  ok() {
    this.close.emit(this.newname);
  }

  cancel() {
    this.close.emit(null);
  }
  onSubmit() {
    this.onOK.emit(true);
  }
  // cancel() {
  //   this.onOK.emit(null);
  // }
  // str: string = 'OK';

  // submit() {
  //   this.onOK.emit(true);
  // }
  ngOnDestroy() {
    this.resizeSubscription$.unsubscribe();
  }
}
