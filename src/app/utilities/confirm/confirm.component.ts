import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
// import "@cds/core/alert/register";
// import "@cds/core/button/register";
import "@cds/core/modal/register";
// import "@cds/core/tag/register";
import { fromEvent, Observable, Subscription } from 'rxjs';
import { share_layoutConfigCam } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';

//import { Resizable } from 'angular-gridster2';

@Component({
  selector: 'app-confirm',
  templateUrl: './confirm.component.html',
  styleUrls: ['./confirm.component.css']
})
export class ConfirmComponent implements AfterViewInit, OnInit {
  @ViewChild('tenInput') tenInputElement: ElementRef;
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
    console.log('asddddddddddddddfsf')
  }

  openModal = false;
  //btnText = 'OK!';
  open(lst: any) {
    // setTimeout(() => {
    console.log('layout:' + JSON.stringify(lst));
    // }, 200);

    this.list = 'u';
    if (lst.Id !== '') {
      this.ten = lst.Name;
      this.IdLayout = lst.Id;
      this.title = 'Sửa preset layout';
      this.shapeTitle = 'wrench';
    }
    else {
      this.title = 'Thêm preset layout';
      this.ten = '';
      this.shapeTitle = 'plus-circle'
    }
    this.favoriteList = lst;


    // console.log('favoriteList:' + this.favoriteList);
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
    console.log('here', this.favoriteList)
    let favlist: share_layoutConfigCam = new share_layoutConfigCam();
    if (this.favoriteList !== null || this.favoriteList !== undefined) {
      favlist.Id = this.load.replaceSpace(this.favoriteList.Id.toString());//.replaceAll(' ', '');
      favlist.Name = this.ten.toString().trimStart().trimEnd();
      favlist.dashboard = this.favoriteList.dashboard;
      favlist.playerConfig = this.favoriteList.playerConfig;
      favlist.cols = this.favoriteList.cols;
      favlist.rows = this.favoriteList.rows;
    } else {
      favlist.Id = '';
      favlist.Name = this.ten;
      favlist.dashboard = [];
      favlist.playerConfig = [];
      favlist.cols = this.favoriteList.cols;
      favlist.rows = this.favoriteList.rows;
    }
    // console.log('log UpdateFavoriteLayout')
    this.load.transferData('UpdateFavoriteLayout', favlist);
    this.list = null;
  }

  ngOnDestroy() {
  }
  ngAfterViewInit(): void {
    // console.debug(`Current route: ${this.router.url}`);
    // setTimeout(() => {
    // console.log('bbbbb', this.tenInputElement.nativeElement);
    // }, 0);
  }
}
