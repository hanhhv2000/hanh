import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import "@cds/core/alert/register";
import "@cds/core/button/register";
import "@cds/core/modal/register";
import "@cds/core/tag/register";
import { fromEvent, Observable, Subscription } from 'rxjs';
import { ShareDataService } from 'src/app/pages/share-data.service';

//import { Resizable } from 'angular-gridster2';

@Component({
  selector: 'app-confirm',
  templateUrl: './confirm.component.html',
  styleUrls: ['./confirm.component.css']
})
export class ConfirmComponent implements OnInit {

  constructor(private load: ShareDataService) { }
  // @Input('openModal') openModal: boolean;
  @Output() onOK: EventEmitter<boolean> = new EventEmitter();
  title: string = 'Thông báo?';
  chuoi: string = 'Bạn có chắc chắn xóa ?';
  @Input() btnText = 'OK!';
  @Input() oldname = "";
  resizeObservable$: Observable<Event>;
  resizeSubscription$: Subscription;
  @Output() close = new EventEmitter<string>();
  newname = "";
  d: any = [];
  list = null;
  ten: string = '';
  favoriteList: any;
  IdLayout: string = '';
  ngOnInit(): void {

  }

  openModal = false;
  //btnText = 'OK!';
  open(lst: any) {
    this.list = 'u';
    //this.newname = str;
    console.log(lst);
    this.ten = lst.Name;
    this.IdLayout = lst.Id;
    this.favoriteList = lst;
  }
  ok() {
    // this.d[0]='true';
    // this.d[1] =this.newname;
    this.onOK.emit(true);
    //  console.log(this.d);
    this.openModal = false;
  }

  cancel() {
    // this.d[0]='true';
    this.onOK.emit(false);
    this.openModal = false;

    //this.close.emit(null);
  }
  onUpdate() {
    this.load.transferData('UpdateFavoriteLayout', this.favoriteList);
  }
  // onSubmit() {
  //   this.onOK.emit(true);
  // }
  // cancel() {
  //   this.onOK.emit(null);
  // }
  // str: string = 'OK';

  // submit() {
  //   this.onOK.emit(true);
  // }
  ngOnDestroy() {
    this.resizeSubscription$.unsubscribe();
  }
}
