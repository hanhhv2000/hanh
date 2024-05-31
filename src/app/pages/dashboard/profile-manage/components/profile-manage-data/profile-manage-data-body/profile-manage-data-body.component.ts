import { Component, NgZone, OnInit } from '@angular/core';
import { AdminApiService } from 'app/services/admin-api.service';
import { IFaceProfileData } from 'app/interfaces/face-profile';
import { ClrDatagridComparatorInterface } from '@clr/angular';
import { IObjectTypesMinimalData } from 'app/interfaces/object-types';
import { ApiService } from 'src/app/services/api.service';
import { ClrDialogService } from 'clr-dialog';
import { EditFaceProfileDetailComponent } from './edit-face-profile-detail/edit-face-profile-detail.component';
import { AddNewProfileBtnComponent } from '../profile-manage-data-header/add-new-profile-btn/add-new-profile-btn.component';
import { DeleteFaceProfileDetailComponent } from './delete-face-profile-detail/delete-face-profile-detail.component';
import { BlacklistFaceImportComponent } from '../../../blacklist-face-import/blacklist-face-import.component';
import { ShareDataService } from 'app/pages/share-data.service';


class ObjectTypeComparator
  implements ClrDatagridComparatorInterface<IFaceProfileData> {
  compare(a: IFaceProfileData, b: IFaceProfileData): number {
    if (!a.objectTypes.length && !b.objectTypes.length) {
      return 0;
    }
    if (a.objectTypes.length && b.objectTypes.length) {
      return a.objectTypes[0].name > b.objectTypes[0].name ? 1 : -1;
    }
  }
}

@Component({
  selector: 'app-profile-manage-data-body',
  templateUrl: './profile-manage-data-body.component.html',
  styleUrls: ['./profile-manage-data-body.component.css'],
})
export class ProfileManageDataBodyComponent implements OnInit {
  public objectTypeComparator = new ObjectTypeComparator();
  isLoading: boolean;
  faceProfileList: IFaceProfileData[];
  listFace: [];
  dialogResult: any;
  arrayIdChecked: any = [];
  checkAll: boolean;


  constructor(private api: ApiService, private adminApiService: AdminApiService,  private _clrDialogService: ClrDialogService, private ser: ShareDataService) {
    this.faceProfileList = [];
    this.isLoading = false;
    this.checkAll = false;
  }

  ngOnInit(): void {
    // (async () =>  this.refresh_Face())();

    this.refresh_Face();


  }

  handleMappingObjectTypesString(objectTypes: IObjectTypesMinimalData[]) {
    let value = '';
    if (objectTypes != null && JSON.parse(objectTypes.toString()).length) {
      value = JSON.parse(objectTypes.toString()).map((item) => item.label).join(', ');
    }

    return value;
  }

  public async refresh_Face() {
    const res = await this.api.getListFace();
    this.faceProfileList = [];
    this.faceProfileList = res.data;


  }



  changeGridItem(e) {
    if (e) {
      this.refresh_Face();
    }
    else {
    }
  }

  goEditPage(item: IFaceProfileData) {
    let tam = {
      profileData: item
    }
    this.openDialog(EditFaceProfileDetailComponent, tam);
  }

  goDeletePage(item: IFaceProfileData) {
    let tam = {
      profileData: item
    }
    this.openDialog(DeleteFaceProfileDetailComponent, tam);
  }

  goAddPage() {
    console.log('goAddPage');
    let tam = {
    }
    this.openDialog(AddNewProfileBtnComponent, tam);
  }

  exportData() {
    console.log('exportData');

    if(this.arrayIdChecked.length == 0){
      this.ser.showWarn('Chưa chọn thông tin cần export !');

      return;
    }

    let title = 'Danh sách khuôn mặt';
    let columns = ['Khuôn mặt', 'Họ tên', 'Ngày sinh', 'Giới tính', 'Số CMND/CCCD', 'Nghề nghiệp', 'Địa chỉ'];
    let nameFile = "DANH_SACH_KHUON_MAT";

    let dataExport = [];

    var temp = [];

    this.faceProfileList.forEach((e) => {
      if(this.arrayIdChecked.indexOf(e.id) != -1){
        temp.push(e);
      }
    });


    temp.forEach(e => {
      dataExport.push({
        'linkImage': e.originalImage ?? '',
        'name': e.fullName ?? '',
        'birth': e.birth ?? '',
        'gender': e.gender == '1' ? 'Nam' : 'Nữ',
        'idCardNo': e.idCardNo ?? '',
        'job': e.job ?? '',
        'address': e.address ?? ''
      })
    })

    this.api.exportAsExcelFilerKhuonMat(title, columns, dataExport, nameFile, 'Sheet1');
  
  }

  goImportPage() {
    console.log('goImportPage');
    let tam = {
    }
    this.openDialog(BlacklistFaceImportComponent, tam);
  }

  openDialog(t: any, s: any, deletePermissionId?: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      console.log('result ', result);
      this.dialogResult = result.data;
      if (t == EditFaceProfileDetailComponent || t == AddNewProfileBtnComponent || t == DeleteFaceProfileDetailComponent || t == BlacklistFaceImportComponent) {
        if (this.dialogResult) {
          this.refresh_Face();
        }
      }
    });
  }

  handleCheckBox(item,event,e){
    console.log(item,event,e);

    if(e == 'parent'){
      this.checkAll = !this.checkAll;
      if(!this.checkAll){
        this.arrayIdChecked = [];
      }
      else{
        this.faceProfileList.forEach((e) =>{

          this.arrayIdChecked.push(e.id);
        })
      }
    }
    else{
      if(this.arrayIdChecked.indexOf(item.id) != -1){
        this.arrayIdChecked = this.arrayIdChecked.filter(e => e !== item.id);
      }else{
        this.arrayIdChecked.push(item.id)
      }
    }
    console.log('this.arrayIdChecked ',this.arrayIdChecked);

  }



}
