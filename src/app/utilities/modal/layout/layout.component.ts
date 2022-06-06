import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { ModalComponent } from 'angular-custom-modal';
//import { ModalComponent } from 'angular-custom-modal';
import { AutofocusDirective } from 'src/app/pages/autofocus.directive';
import { User } from 'src/app/pages/share-data';



@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent {
  // @ViewChild('myModal') modal: ModalComponent;
  // modalTitle: string = 'afdsgdg';
  // modalContent = 'aaaaaaaaaaaa';
  // constructor() { }

  // ngOnInit(): void {
  // }
  @ViewChild(AutofocusDirective) autofocus: AutofocusDirective;
  // @Output() on_OK: EventEmitter<User> = new EventEmitter<User>();
  @Output('modalConfirmBtnHit') bhit: EventEmitter<User> = new EventEmitter<User>();
  @ViewChild('layoutModal') modal: ModalComponent;

  title: 'TEST';
  show = false;
  user: User;

  open(user: User) {
    // this.show = true;
    this.modal.open();
    this.user = Object.create(user); // clone the user (we don't want to modify the original in the dialog)
    setTimeout(() => {
      if (this.autofocus) {
        this.autofocus.setFocus();
      }
    }, 0.1);
  }

  close(layoutModal, t) {
    if (t) {
      this.bhit.emit(this.user);
    }
    this.user.firstName = '';
    layoutModal.close();
  }

  onKeyPress(event) {
    if (event.keyCode === 13) {
      this.bhit.emit(this.user);
    }
  }

  // onSubmit(layoutModal) {
  //   this.bhit.emit(this.user);
  //   this.user.firstName = '';
  //   layoutModal.close();
  // }

}
