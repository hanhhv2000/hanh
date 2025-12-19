import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
// import { ClrDialogRef, CLR_DIALOG_DATA } from 'clr-dialog';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-xacnhan',
  templateUrl: './xacnhan.component.html',
  styleUrls: ['./xacnhan.component.css']

})
export class XacnhanComponent implements OnInit {
  @Output() msgChanged = new EventEmitter<any>();
   @Output() XacNhanXoa = new EventEmitter<any>();
  list = null;
  deleteConfirm:boolean=false;
  modalContent: string;
  content: string;
  isRevertAgreement = null
  constructor() {
    
  }

  ngOnInit(): void {

  }
  open(ev: any) {
    console.log('ev',ev)
    this.list = ev;
    this.deleteConfirm = true;
    this.modalContent = 'Chắc chắn xóa ' + this.list.Name + ' ?'
  }
  // onDelete() {
  //   this.msgChanged.emit(true);
  //   this.list = null;
  // }
  confirmDelete() {
     this.XacNhanXoa.emit(this.list);
     this.deleteConfirm = false;
  }
  onClose(){
    this.deleteConfirm = false;
  }

}
