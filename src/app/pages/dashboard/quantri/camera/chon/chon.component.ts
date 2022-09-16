import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { ClrWizard } from '@clr/angular';
import { ClrDialogService, CLR_DIALOG_DATA } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-chon',
  templateUrl: './chon.component.html',
  styleUrls: ['./chon.component.css']
})
export class ChonComponent implements OnInit {
  content: any;
  title = '';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  allRoles: any = [];
  selectedCode: any;
  selected: any;
  selectedDonvi: any;
  quyen: string;
  TheResult: any = [];
  selectedOption: string;
  dialogResult: string;
  selectedCam: any = [];
  xlOpen: boolean = true;
  @ViewChild("wizardxl") wizardExtraLarge: ClrWizard;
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
      this.quyen = 'false';
      // this.refresh_Org().then(ax => {
      //   this.selectedDonvi = this.don_vi[0].Value;
      // })

      //  console.log(this.don_vi)
      this.selected = {
        maNhom: '',
        tenNhom: '',
        Mota: '',
        cameraIds: [],
      }
    } else {

      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyen = 'false'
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
  setData() {

  }
}
