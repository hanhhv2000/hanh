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
   @Output() dataFromXacNhanXoa = new EventEmitter<any>();
  list = null;
  deleteConfirm:boolean=false;
  modalContent: string;
  // subscription: Subscription;
  content: string;
  isRevertAgreement = null
  constructor() {
    // this.content = (typeof data.content === 'string' || data.content instanceof String) ? data.content : '';
    // console.log('du lieu xoa', data)
    // if(this.content =='' && data.content.service==null)
    // this.isRevertAgreement = data.content;
    // console.log('dialog Xóa Content', this.content);
    // this.modalContent = `Xác nhận xóa ${this.content}?`
  }

  ngOnInit(): void {

  }
  open(ev: any) {
    // console.log('ev',ev)
    this.list = ev;
    this.deleteConfirm = true;
    this.modalContent = 'Chắc chắn xóa ' + this.list.name + ' ?'
  }
  onDelete() {
    this.msgChanged.emit(true);
    this.list = null;
  }
  setData() {
     this.dataFromXacNhanXoa.emit(this.list);
     this.deleteConfirm = false;
  }
  onClose(){
    this.deleteConfirm = false;
  }

}
