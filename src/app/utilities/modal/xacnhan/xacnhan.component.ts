import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { ClrDialogRef, CLR_DIALOG_DATA } from 'clr-dialog';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-xacnhan',
  templateUrl: './xacnhan.component.html',
  styleUrls: ['./xacnhan.component.css']

})
export class XacnhanComponent implements OnInit {
  @Output() msgChanged = new EventEmitter<any>();
  list = null;
  username: any = [];
  item: any = [];
  name: any;
  modalContent: string;
  subscription: Subscription;
  content: string;
  constructor(@Inject(CLR_DIALOG_DATA) public data, public dialogRef: ClrDialogRef<XacnhanComponent>) {
    this.content = data.content;
    // console.log(this.content);
    this.modalContent = 'Chắc chắn xóa ' + this.content + ' này ?'
  }

  ngOnInit(): void {

  }
  open(ev: any) {
    this.list = 'tttttttttttttttttttt';
    this.modalContent = 'Chắc chắn xóa ' + ev + ' này ?'
  }
  onDelete() {
    this.msgChanged.emit(true);
    this.list = null;
  }
  setData() {
    this.dialogRef.close({ data: true });
    this.list = null;
  }

}
