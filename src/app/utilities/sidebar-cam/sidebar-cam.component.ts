import { Component, OnInit, ViewChild } from '@angular/core';
import { ConfirmComponent } from '../confirm/confirm.component';
//import { ConfirmComponent } from 'src/app/pages/dashboard/confirm/confirm.component';
import { share_layoutConfigCam } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { fromEvent, Observable, Subscription } from 'rxjs';
import { ConfirmModalComponent } from '../confirm-modal/confirm-modal.component';
//import { ClarityModalSer } from '@clr/angular';
//import { DialogService } from 'dialog-service';




@Component({
  selector: 'app-sidebar-cam',
  templateUrl: './sidebar-cam.component.html',
  styleUrls: ['./sidebar-cam.component.css']
})
export class SidebarCamComponent implements OnInit {
  username: any = [];
  layout: any = [];
  objLayout: any = [];
  insideHTML = `<p>
  abcxyz
</p>`
  @ViewChild('confirmModal') modal: ConfirmModalComponent;
  modalContent = 'Chắc chắn xóa Layout này?';
  modalTitle = 'Thông báo';
  openModal = false;
  ansModal :boolean =false;
  constructor(private api: ApiService, private shareData: ShareDataService, private ser: ShareDataService) { }
  camUrl: string = this.api.APIUrl;
  @ViewChild(ConfirmComponent) modal1: ConfirmComponent;
  confirm = false;
  name = "old name";
  tenLayout:string ='';

  showIt = false;

  ngOnInit(): void {


    this.refresh_userInfor();
  }
  refresh_userInfor() {
    let data = this.shareData.userInfo.userData;
    for (let i = 0; i < data['data'].length; i++) {
      this.username.push(data['data'][i]);
    }
  }

  LayoutToCam(id: string, ten: string, el) {
    let new_data = new share_layoutConfigCam();
    let cols = 0, rows = 0;
    let dashboard: any = [];
    // let ele = el.target.className;
    // console.log(ele);
    let element = document.getElementsByClassName(el.target.className);
    // //  console.log(element);
    element[0].addEventListener('mousedown', function (e) { e.preventDefault(); }, false);
    // element[0].setAttribute('onmouseover', "this.style.cursor = pointer");
    let layoutItem = this.shareData.userInfo.userData['data'];
    let tam_playCof: any = [];
    let t: number = 0;
    for (let i = 0; i < layoutItem.length; i++) {
      if (layoutItem[i].Id === id) {
        dashboard = layoutItem[i].dashboard;
        tam_playCof = layoutItem[i].playerConfig;
        cols = layoutItem[i].cols;
        rows = layoutItem[i].rows;
        break
      }
    }
    new_data.playerConfig = tam_playCof;
    new_data.cols = cols;
    new_data.rows = rows;
    new_data.dashboard = dashboard;
    new_data.Id = id;
    new_data.Name = ten;
    // this.shared.layoutConfigCam = new_data;
    // console.log(new_data);
    // // console.log(this.shared.layoutConfigCam);
    this.ser.currentDetail.next(new_data);
  }
  onMouseDown(e: MouseEvent) {
    if (e.detail > 1) e.preventDefault();
  }
  ListOnHover(e, Id) {

    let c = document.getElementsByClassName('ng_' + Id);
    //console.log(t, str, c);
    if (c.length > 0)
      c[0].setAttribute('style', 'visibility:visible');
  }
  ListOutHover(e, Id) {

    let c = document.getElementsByClassName('ng_' + Id);
    //  console.log(c);
    if (c.length > 0)
      c[0].setAttribute('style', 'visibility:hidden');
  }
  openmodal(id) {
    // this.dialog.withConfirm(
    //   title?: '',           // defaults to 'Confirm?'
    //   options?: { 
    //     content?: string 
    //     acceptButton?: string   // defaults to 'Yes'
    //     cancelButton?: string   // defaults to 'No
    //     cancelMessage?: string 
    // ).subscribe(result => console.log('Confirm:', result));

  }
  // closeModal(myModal) {
  //   myModal.close();
  //   console.log('abc');
  // }
  // closeModal(e) {
  //   this.showIt = false;
  // }
  // open(Id, Name) {
  //   this.showIt = true;
  // }
  deletelayout(s:string)
  {
    this.modal1.open(s);
    this.tenLayout =s;
  }

  showModal() {
    this.showIt = true;
  }
  closeModal(newName: string) {
    this.showIt = false;
    if (newName) this.name = newName;
  }
  modalHit(e) {
    console.log(e);
    this.ansModal = e;
  }
  onclick(Id)
  {
    if(this.ansModal)
    console.log(Id)
  }
  receiveChildData(e)
  {
    console.log(e);
    console.log(this.tenLayout);
    // if(e)
    // {
//xóa record
    // }

  }

}
