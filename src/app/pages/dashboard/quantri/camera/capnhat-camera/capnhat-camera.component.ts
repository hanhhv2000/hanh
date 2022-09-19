import { Component, Inject, OnInit } from '@angular/core';
import { ClrDialogService, CLR_DIALOG_DATA } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-capnhat-camera',
  templateUrl: './capnhat-camera.component.html',
  styleUrls: ['./capnhat-camera.component.css']
})
export class CapnhatCameraComponent implements OnInit {
  don_vi: any = [];
  GroupCamera: any = [];
  Server: any = [];
  maCamera: string;
  tenCamera: string;
  selectedServer: any;
  selectedCamGroup: any;
  selectedDonvi: any;
  quyen: boolean = false;
  content: any;
  title = '';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  allRoles: any = [];
  selectedCode: any;
  selected: any;
  
  TheResult: any = [];
  selectedOption: string;
  dialogResult: string;
  constructor(@Inject(CLR_DIALOG_DATA) public data, private ser: ShareDataService, private api: ApiService, private _clrDialogService: ClrDialogService) {
    this.content = data.content;
    console.log(this.content)
  }

  ngOnInit(): void {
    this.GetInfo();
  }
  GetInfo() {
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyen = false;
      // this.refresh_Org().then(ax => {
      //   this.selectedDonvi = this.don_vi[0].Value;
      // })

      //  console.log(this.don_vi)
      this.selected = {
        maCam: '',
        tenCam: '',
        tag: '',
        ptz:'',
        cameraIds: [],
      }
    } else {

      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyen = false
      // this.selected = {
      //   maNhom: this.content.data.camGroupId,
      //   tenNhom: this.content.data.camGroupName,
      //   Mota: this.content.data.camGroupDescription,
      //   cameraIds: this.content.data.cameraList
      // }

    }
    //  this.getColorClass();
    console.log(this.selected);
  }
  selectOrg(e) {

  }
  selectOption(e){

  }
  selectGroupCam(e) { }

  selectServer(e) {

  }
  setData() {

  }
  getColorClass(){}
  onCapquyen(){}
}
