import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ModalComponent } from 'angular-custom-modal';

@Component({
  selector: 'app-confirm-modal',
  templateUrl: './confirm-modal.component.html',
  styleUrls: ['./confirm-modal.component.css']
})
export class ConfirmModalComponent implements OnInit {
  @Input() modalContent: string;
  @Input() modalTitle: string;

  @Output('modalConfirmBtnHit') btnHit = new EventEmitter<boolean>();
  @ViewChild('myModal') modal: ModalComponent;
  basic = false;
  constructor() { }

  ngOnInit(): void {
  }

  openModal() {
    this.modal.open();
    // console.log(str);
  }

  closeModal(myModal, confirm) {
    myModal.close();
    this.btnHit.emit(confirm);
  }

}
