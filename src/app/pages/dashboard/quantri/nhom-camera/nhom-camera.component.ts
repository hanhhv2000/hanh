import { Component, OnInit } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { XacnhanComponent } from 'src/app/utilities/modal/xacnhan/xacnhan.component';
import { CapnhatNhomComponent } from './capnhat-nhom/capnhat-nhom.component';
import { ChoncameraComponent } from './choncamera/choncamera.component';

@Component({
  selector: 'app-nhom-camera',
  templateUrl: './nhom-camera.component.html',
  styleUrls: ['./nhom-camera.component.css']
})
export class NhomCameraComponent implements OnInit {
  userRole: any = [];
  data: any = [];
  dialogResult: any;
  loading: boolean = false;

  constructor(private auth: AuthService, private ser: ShareDataService, private api: ApiService, private _clrDialogService: ClrDialogService) { }

  ngOnInit(): void {
    this.GetAllGroupCameras();
    //  console.log(this.auth.userRoles)
  }
  async GetAllGroupCameras() {
    this.data = [];
    if (this.chkVaitroQuyen('camgroup_getall')) {
      const res = await this.api.getAllCameraGroups();
      if (res.code == 1) {
        // this.data = res.data;
        let tam: any = res.data;
        for (let i = 0; i < tam.length; i++) {
          let s = tam[i].cameraList;
          if (s.length > 0) {

            for (let j = 0; j < s.length; j++) {
              Object.assign(s[j], { idx: j + 1 });
              // console.log(s)
            }
          }
          let r = {
            cameraList: s,
            camGroupId: tam[i].camGroupId,
            camGroupName: tam[i].camGroupName,
            camGroupDescription: tam[i].camGroupDescription,
            createdOn: tam[i].createdOn
          }
          //  Object.assign(unq[i], { roleId: t[0], roleDescription: ar[0] });
          //})
          this.data.push(r);
        }
        //     this.data = this.onCreateArr(unq);

      }
      //    console.log(this.data)
    }
    else {
      this.ser.showWarn('Chưa được cấp quyền!');
      this.data = [];
    }
  }
  chkVaitroQuyen(q: string) {
    //  let q = 'get_all_roles_pers';
    let str = this.auth.userRoles.find(x => x.permissionId === q);
    if (str)
      return true;
    else
      return false;
  }
  chkUserName(q: string) {
    //  let q = 'get_all_roles_pers';
    let str = this.data.find(x => x.username === q);
    // console.log(str)
    if (str)
      return true;
    else
      return false;
  }
  onEdit(e) {
    if (this.chkVaitroQuyen('camgroup_update')) {
      //   console.log(e);
      let tam = {
        title: 'Cập nhật nhóm camera',
        data: e,
        btn_title: 'Đồng ý',
        shape: 'storage',
        shapeTitle: 'wrench'
      }
      this.openDialog(CapnhatNhomComponent, tam);
    }
    else
      this.ser.showWarn('Chưa được cấp quyền cập nhật nhóm camera!');
    // });
  }
  onAdd() {
    if (this.chkVaitroQuyen('camgroup_tao')) {
      let tam = {
        title: 'Thêm mới nhóm camera',
        data: [],
        //  prCode: this.pCode,
        btn_title: 'Lưu',
        shape: 'inbox',
        shapeTitle: 'plus-circle'
      }
      this.openDialog(CapnhatNhomComponent, tam);
    } else
      this.ser.showWarn('Chưa được cấp quyền tạo nhóm camera!');
  }
  onDelete(e) {

    if (this.chkVaitroQuyen('camgroup_del')) {
      //let tam  = this.auth.userRoles;
      this.openDialog(XacnhanComponent, e.camGroupId);
    }
    else
      this.ser.showWarn('Không được xóa nhóm :' + e.camgroupName);
  };
  async deleteCamGroup(CamGroupId: any) {
    try {
      const res = await this.api.deleteCameraGroup(CamGroupId);
      if (res.code === 1) {

        this.ser.showSuccess('Xóa thành công nhóm : ' + CamGroupId);
        this.GetAllGroupCameras();
      }
    }
    catch (e) {

      this.ser.showError(e);
    }


  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(Result => {
      this.dialogResult = Result.data;
      // console.log(Result)
      if (t == CapnhatNhomComponent) {
        //  if (this.dialogResult) {
        this.GetAllGroupCameras();
        //   }
      } else if (t == ChoncameraComponent) {
        if (this.dialogResult)
          this.AssignCamera(s.camGroupId, Result);
        //  console.log(Result, s.camGroupId)
      } else if (t == XacnhanComponent) {
        if (this.dialogResult)
          this.deleteCamGroup(s);

      }
    });
  }
  onGanCamera(e) {
    if (this.chkVaitroQuyen('assignCamerasToGroup')) {
      this.openDialog(ChoncameraComponent, e);
    }
    else
      this.ser.showWarn('Chưa được cấp quyền cập nhật nhóm camera!');
  }
  async AssignCamera(Id: string, cam) {
    if (this.chkVaitroQuyen('assignCamerasToGroup')) {
      // console.log(Id, cam);
      try {
        const res = await this.api.assignCamerasToGroup(Id, cam);
        if (res.code == 1) {
          this.ser.showSuccess('Cập nhật thành công!');
          //  setTimeout(() => {
          this.GetAllGroupCameras();
          //   }, 500);
          // this.ser.transferData('UpdateSuccessCamera', 'true');
        }
        else
          this.ser.showWarn('Cập nhật không thành công :' + res.msg)
      } catch (e) {
        this.ser.showError(e);

      }
    }
  }
}
