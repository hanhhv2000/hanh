import { Component, EventEmitter, OnInit, Output } from '@angular/core';


@Component({
  selector: 'app-xacnhan',
  templateUrl: './xacnhan.component.html',
  styleUrls: ['./xacnhan.component.css']

})
export class XacnhanComponent implements OnInit {
  @Output() msgChanged = new EventEmitter<any>();
  @Output() XacNhanXoa = new EventEmitter<any>();
  list:any = [];
  deleteConfirm: boolean = false;
  modalContent: string='';
  content: string='';
  isRevertAgreement = null;

  constructor() {
  }
  ngOnInit(): void {

  }
  open(ev: any) {
    this.list = ev;
    this.deleteConfirm = true;
    this.modalContent = 'Chắc chắn xóa (huỷ) ' + this.list.Name + ' ?'
  }
  confirmDelete() {
    this.XacNhanXoa.emit(this.list);
    this.deleteConfirm = false;
  }
  onClose() {
    this.deleteConfirm = false;
  }

}
