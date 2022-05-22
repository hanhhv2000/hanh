import { Component, EventEmitter, OnInit, Output } from '@angular/core';
//import { ClrModal } from '@clr/angular';

@Component({
  selector: 'app-confirm',
  templateUrl: './confirm.component.html',
  styleUrls: ['./confirm.component.css']
})
export class ConfirmComponent implements OnInit {

  constructor( ) { }
  @Output() onOK: EventEmitter<string> = new EventEmitter<string>();

  ngOnInit(): void {
  }
  show = false;
  open() {
    this.show = true;
    // this.user = Object.create(user); // clone the user (we don't want to modify the original in the dialog)

    // setTimeout(() => {
    //   if (this.autofocus) {
    //     this.autofocus.setFocus();
    //   }
    // }, 0.1);
  }
  cancel() {
    this.show = false;
  }
  str: string ='OK';
  // onClose() {
  // debugger;
  //   this.dialogRef.close('OK');
  // }
  submit() {
   // debugger;
      
      //this.messageEvent.emit(this.str);
      this.onOK.emit(this.str);
    }

}
