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
  // username: any = [];
  //item: any = [];
  //name: any;
  modalContent: string;
  // subscription: Subscription;
  content: string;
  isRevertAgreement = null
  constructor(@Inject(CLR_DIALOG_DATA) public data, public dialogRef: ClrDialogRef<XacnhanComponent>) {
    this.content = (typeof data.content === 'string' || data.content instanceof String) ? data.content : '';
    // console.log('du lieu xoa', data)
    if(this.content =='' && data.content.service==null)
    this.isRevertAgreement = data.content;
    // console.log('dialog Xóa Content', this.content);
    this.modalContent = `Xác nhận xóa ${this.content}?`
  }

  ngOnInit(): void {

  }
  open(ev: any) {
    this.list = 'tttttttttttttttttttt';
    this.modalContent = 'Chắc chắn xóa ?'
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
