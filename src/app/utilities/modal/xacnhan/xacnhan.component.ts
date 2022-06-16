import { Component, EventEmitter, OnInit, Output } from '@angular/core';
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
  constructor() { }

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

}
