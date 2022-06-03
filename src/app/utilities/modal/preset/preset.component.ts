import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { ClrWizard } from '@clr/angular';
import { Observable, Subject } from 'rxjs';
import { AutofocusDirective } from 'src/app/pages/autofocus.directive';
import { ConfirmOptions, User } from 'src/app/pages/share-data';
import { DialogService } from 'src/app/services/dialog.service';
//import { Wizard } from 'clarity-angular';

@Component({
  selector: 'app-preset',
  templateUrl: './preset.component.html',
  styleUrls: ['./preset.component.css']
})
export class PresetComponent implements OnInit {
  readonly DEFAULT_OPTIONS: ConfirmOptions = {
    acceptText: 'Ok',
    cancelText: 'Cancel',
    acceptType: 'primary',
  };

  @ViewChild(AutofocusDirective) autofocus: AutofocusDirective;
  @Output() onOK: EventEmitter<User> = new EventEmitter<User>();
  // private optionsSubject$: Subject<ConfirmOptions> = new Subject<ConfirmOptions>();
  // options$: Observable<ConfirmOptions> = this.optionsSubject$.asObservable();
  comic = null;

  options$: Observable<ConfirmOptions>;

  constructor(private dialogService: DialogService) {
    this.options$ = this.dialogService.options$;
  }
  // constructor() { }

  ngOnInit(): void {
  }
  title = 'Cấu hình Preset';
  chuoi = 'Preset sẽ được cấu hình'
  show = false;

  user: User;

  open(user: User) {
    // this.show = true;
    this.comic = 'tttttttttttttttttttt';
    this.user = Object.create(user); // clone the user (we don't want to modify the original in the dialog)
    setTimeout(() => {
      if (this.autofocus) {
        this.autofocus.setFocus();
      }
    }, 0.1);
  }

  // close() {
  //   this.show = false;
  // }

  // onKeyPress(event) {
  //   if (event.keyCode === 13) {
  //     this.onOK.emit(this.user);
  //   }
  // }

  // onSubmit() {
  //   this.onOK.emit(this.user);
  // }
  // deleteOrder() {

  // }
  getAcceptClass(acceptType: string): string {
    const classMap = {
      primary: 'btn-primary',
      success: 'btn-success',
      warning: 'btn-warning',
      danger: 'btn-danger',
    };
    return classMap[acceptType];
  }

  close(value: boolean) {
    this.dialogService.close(value);
  }
  @ViewChild('wizard') wizard: ClrWizard;
  stepTwoYes: boolean = false;
  stepTwoNo: boolean = false;
  _open: boolean = false;

  // open() {
  //   this._open = !this.open;
  // }

  // doCustomClick(buttonType: string): void {
  //   if (buttonType === 'custom-next') {
  //     console.log('yes')
  //     this.stepTwoYes = true;
  //     this.stepTwoNo = false;
  //   } else {
  //     console.log('no')
  //     this.stepTwoYes = false;
  //     this.stepTwoNo = true;
  //   }
  //   setTimeout(() => {
  //     this.wizard.next();
  //   });
  // }

}
