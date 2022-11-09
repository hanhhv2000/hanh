import { Component, Inject, OnInit } from '@angular/core';
import { ClrDialogService, CLR_DIALOG_DATA } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { ChoncameraComponent } from '../choncamera/choncamera.component';

enum ColorClass {
  on = 'status-on',
  off = 'status-off',
}

@Component({
  selector: 'app-capnhat-nhom',
  templateUrl: './capnhat-nhom.component.html',
  styleUrls: ['./capnhat-nhom.component.css']
})
export class CapnhatNhomComponent implements OnInit {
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


  constructor(@Inject(CLR_DIALOG_DATA) public data, private ser: ShareDataService, private api: ApiService, private _clrDialogService: ClrDialogService) {
    this.content = data.content;
  }
  ngOnInit(): void {
    this.GetInfo();
  }
  // async refresh_Org() {
  //   const res = await this.api.getAllOrganizations();
  //   // console.log(res);
  //   let tam = res.data;
  //   for (let i = 0; i < tam.length; i++) {
  //     this.don_vi.push({ Value: tam[i].orgId, Text: tam[i].orgDescription });
  //   }
  //   // tam.forEach(el => {
  //   //   this.don_vi.push({ Value: el.orgId, Text: el.orgDescription });
  //   // });

  // }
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
      this.quyen = 'disabled';
      this.selected = {
        maNhom: this.content.data.camGroupId,
        tenNhom: this.content.data.camGroupName,
        Mota: this.content.data.camGroupDescription,
        cameraIds: this.content.data.cameraList
      }

    }
    this.getColorClass();
    // console.log(this.selected);
  }
  async setData() {
    let res: any;

    try {
      if (this.onchkData() === '') {
        res = await this.api.createCameraGroup(this.selected.tenNhom, this.selected.Mota);
        // console.log(res)
        if (res.code === 1) {
          if (this.title == 'Thêm mới nhóm camera') {

            this.TheResult.push('true');
            this.ser.showSuccess('Thêm mới thành công!');
            // }


          } else {

            this.TheResult.push('true');
            this.ser.showSuccess('Cập nhật thành công!');


          }
        } else
          this.ser.showWarn('Không cập nhật được tới database!');
      }
      else {
        this.TheResult.push('false');
        this.ser.showInfo(this.onchkData());
      }
    }
    catch (er) {
      this.ser.showError('Lỗi: ' + er);
    }
  }
  private onchkData() {
    let s: string = '';
    if (this.selected.tenNhom === '') {
      s = 'Chưa nhập tên nhóm';
      // else if (!this.chkEmail(this.selected.email)) {
      //   if (s === '')
      //     s = 'Email chưa chuẩn!';
      //   else
      //     s = s + ', Email chưa chuẩn!'

    }

    return s;
  }
  // private chkPermission() {
  //   if (this.selectedCam.length > 0)
  //     return true;
  //   else
  //     return false;
  // }
  formatDateToDate(dat) {
    //if(dat)
    let d = dat.split("/");

    //let formattedDate = d[2] + '/' + d[1] + '/' + d[0];
    return new Date(d[1] + '/' + d[0] + '/' + d[2]);
  }

  dateTo2digits(t): string {
    return (t < 10 ? '0' : '') + t;
  }

  chkEmail(e) {
    const regularExpression = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return regularExpression.test(String(e).toLowerCase());
  }
  keyPress(event: any) {
    const pattern = /[0-9\+\-\ ]/;

    let inputChar = String.fromCharCode(event.charCode);
    if (event.keyCode != 8 && !pattern.test(inputChar)) {
      event.preventDefault();
    }
  }

  selectOption(e) {
    // console.log(e)
    this.selected.tinhtrang = e;

  }
  onChonCamera() {
    let tam: any;
    // this.refresh_roles().then(ax => {
    if (this.selected.cameraIds.length > 0) {
      tam = {
        current: this.selected.cameraIds,
        allRoles: this.allRoles
      }
    }
    else {
      tam = {
        current: this.selected.vaitro,
        allRoles: this.allRoles
      }

    }
    // console.log(tam)
    this.openDialog(ChoncameraComponent, tam);
    // });
  }
  openDialog(t: any, s: any) {
    // console.log(this.selected.permission);
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result;
      // console.log(result);
      if (t == ChoncameraComponent) {
        if (this.dialogResult.length > 0)
          this.selectedCam = this.dialogResult;
        else
          this.selectedCam = [];
        //this.getColorClass();
      }

    });
  }
  getColorClass() {
    if (this.selectedCam.length > 0) {
      // console.log('aaa');
      return ColorClass.on;
    }
    else {
      //  console.log('bbb');
      return ColorClass.off;
    }
  }
}
