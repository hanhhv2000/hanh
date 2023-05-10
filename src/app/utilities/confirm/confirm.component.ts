import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import "@cds/core/alert/register";
import "@cds/core/button/register";
import "@cds/core/modal/register";
import "@cds/core/tag/register";
import { fromEvent, Observable, Subscription } from 'rxjs';
import { share_layoutConfigCam } from 'src/app/pages/share-data';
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
  title: string = '';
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
  shapeTitle: string;
  // title :string ='';
  ngOnInit(): void {

  }

  openModal = false;
  //btnText = 'OK!';
  open(lst: any) {
    // console.log('layout:' + lst);
    this.list = 'u';
    if (lst.Id !== '') {
      this.ten = lst.Name;
      this.IdLayout = lst.Id;
      this.title = 'Sửa favorite layout';
      this.shapeTitle = 'wrench';
    }
    else {
      this.title = 'Thêm favorite layout';
      this.ten = '';
      this.shapeTitle = 'plus-circle'
    }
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
  onUpdateCreate() {
    let favlist: share_layoutConfigCam = new share_layoutConfigCam();
    if (this.favoriteList !== null || this.favoriteList !== undefined) {
      favlist.Id = this.favoriteList.Id;
      favlist.Name = this.ten;
      favlist.dashboard = this.favoriteList.dashboard;
      favlist.playerConfig = this.favoriteList.playerConfig;
    } else {
      favlist.Id = '';
      favlist.Name = this.ten;
      favlist.dashboard = [];
      favlist.playerConfig = [];
    }
    console.log('log UpdateFavoriteLayout')
    this.load.transferData('UpdateFavoriteLayout', favlist);
    this.list = null;
  }

  ngOnDestroy() {
  }
}
