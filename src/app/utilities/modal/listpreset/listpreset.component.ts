import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { AutofocusDirective } from 'src/app/pages/autofocus.directive';
import { Preset, User } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-listpreset',
  templateUrl: './listpreset.component.html',
  styleUrls: ['./../preset/preset.component.css']
})
export class ListpresetComponent implements OnInit {
  @ViewChild(AutofocusDirective) autofocus: AutofocusDirective;
  @Output() onOK: EventEmitter<User> = new EventEmitter<User>();
  @Output() msg = new EventEmitter<any>();
  // private optionsSubject$: Subject<ConfirmOptions> = new Subject<ConfirmOptions>();
  // options$: Observable<ConfirmOptions> = this.optionsSubject$.asObservable();
  lst = null;
  username: any = [];
  item: any = [];
  name: any;
  subscription: Subscription;

  //options$: Observable<ConfirmOptions>;

  constructor(
    private auth: AuthService,
    private loaddata: ShareDataService,
    private toast: ToastrService,
    private ser: ShareDataService) {
    // this.options$ = this.dialogService.options$;
  }
  // constructor() { }

  ngOnInit(): void {

  }
  title: string;
  chuoi = 'Preset sẽ được cấu hình'
  show = false;
  selected = [];
  // user: User;
  prt: Preset;
  message = '';
  open(prt: Preset) {
    this.lst = 'tttttttttttttttttttt';
    this.title = prt.title;

    this.prt = Object.create(prt); // clone the user (we don't want to modify the original in the dialog)
    console.log(this.prt);
    setTimeout(() => {
      if (this.autofocus) {
        this.autofocus.setFocus();
      }
    }, 0.1);
  }
  refresh_userInfor() {
    this.username = [];
    let data: any = this.auth.userInfo.userData;
    //console.log(data.userData);
    if (data['data'] !== undefined) {
      for (let i = 0; i < data['data'].length; i++) {
        this.username.push(data['data'][i]);
      }
    }
    this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));


  }
  savedata() {
    console.log(this.name);
    this.lst = null
    // console.log(this.item);
    // if (this.name === undefined || this.name === null || this.item.length === 0) {
    //   this.toast.info('Chưa nhập thời gian hoặc chưa chọn Layout!');
    //   this.comic = 'a';
    // }
    // else {
    //   let tam = this.dataPreset(this.name, this.item);
    //   this.loaddata.transferData('transferDataPreset', tam);
    //   this.comic = null;
    // }
  }
  dataPreset(tg, data): object {
    let item: object = {
      time: tg,
      preset: data
    }
    return item
  }
  onMessageChange(item: any) {
    this.item = [];
    this.item = item;
    this.msg.next(this.item);
    // console.log(this.item);
  }
}
