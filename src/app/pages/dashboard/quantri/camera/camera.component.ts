import { Component, OnInit } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { CapnhatCameraComponent } from './capnhat-camera/capnhat-camera.component';
import { ChonComponent } from './chon/chon.component';

@Component({
  selector: 'app-camera',
  templateUrl: './camera.component.html',
  styleUrls: ['./camera.component.css']
})
export class CameraComponent implements OnInit {
  userRole: any = [];
  data: any = [];
  dialogResult: any;
  loading: boolean = false;
  cameraName: any = [];
  selected: any = [];
  selectedCam: any = [];
  len: any;
  content: any;
  result: any = [];
  allCameras: any = [];
  groupCamera: any = [];
  cameraList: any = [];
  constructor(private auth: AuthService, private ser: ShareDataService, private api: ApiService, private _clrDialogService: ClrDialogService) { }

  ngOnInit(): void {
    this.GetAllCameras();
    this.GetGroupCameraName();
    //  console.log(this.auth.userRoles)
  }
  async GetAllCameras() {
    // if()
    try {
      const res = await this.api.getAllCameras(false);
      if (res.code == 1) {
        this.cameraList = res.data
        console.log(res.data);
        //this.ser.showSuccess('Cập nhật thành công!');
        // this.allCameras = await this.onCreateArr(res.data);
        res.data.forEach(d => {
          let grpName: any
          // this.GetGroupCameraName().then(x => {
          grpName = this.groupCamera.find(a => a.camGroupId = d.groupId).camGroupName;
          //   console.log(grpName);
          let output: any = [];
          //  d.output.forEach(b => {
          //  out.push(b.rtsp.enable)
          // out.push({ file: b.file.enable, hls: b.hls.enable, mjpeg: b.mjpeg.enable, rtsp: b.rtsp.enable })
          // })
          let out = {
            file: d.output.file.enable,
            hls: d.output.hls.enable,
            mjpeg: d.output.mjpeg.enable,
            rtsp: d.output.rtsp.enable,
            ws: d.output.ws.enable,
            ptz: d.ptz.enable
          }
          output.push(out);

          let tam = {
            cameraId: d.cameraId,
            cameraDescription: d.cameraDescription,
            camGroupId: d.camGroupId,
            createdOn: d.createdOn,
            organizationIds: d.organizationIds[0],
            serverId: d.serverId,
            serviceIds: d.serviceIds,
            groupId: d.groupId,
            groupCamName: grpName,
            tag: d.tag,
            output: output
          }
          this.cameraName.push(tam);
          // this.allCameras.forEach(d => {
          //   if (d.cameraId.length > 0) {
          //     d.cameraId.forEach(s => {
          //       this.cameraName.push({ cameraId: s.cameraId, cameraDescription: s.cameraDescription });
          //     })

          //   }

        })
        //  this.refreshCam();
        //  })
      }

      console.log(this.cameraName)


    } catch (e) {
      this.ser.showError(e);

    }
  }
  async GetGroupCameraName() {
    if (this.chkVaitroQuyen('camgroup_getall')) {
      const res = await this.api.getAllCameraGroups();
      if (res.code == 1) {
        this.groupCamera = res.data
      }
      console.log(this.groupCamera)
    }
  }

  onCreateArr(myarr: any) {
    // console.log(myarr)
    let arrTam: any = [];
    let r = myarr.map(p => p.camGroupId);
    let unq = [...new Set(r)];
    //  console.log(unq)
    unq.forEach(d => {
      let arr = myarr.filter((obj) => {
        return obj.camGroupId === d;
      });
      // console.log(arr)
      var groups = arr.reduce((obj, item, index) => {
        //  console.log(item.roleId, item.name);
        obj[item.camGroupId] = obj[item.camGroupId] || [];
        obj[item.camGroupId].push({ idx: index + 1, cameraId: item.cameraId, cameraDescription: item.cameraDescription });
        //obj[item.roleDescription]
        //   console.log(obj);
        return obj;
      }, {});
      //console.log(groups);
      var myArray = Object.keys(groups).map(function (key) {
        return { camGroupId: key, cameraId: groups[key] };
      });


      Object.assign(myArray[0], { cameraDescription: arr[0].cameraDescription });
      //   console.log(myArray);
      //this.dataRoles = [...arrTam, ...myArray];
      arrTam = arrTam.concat(myArray);
    })

    // console.log(arrTam);
    return arrTam;

  }
  async GetAllGroupCameras() {
    this.groupCamera = [];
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
          this.groupCamera.push(r);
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
    console.log(str)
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
      //   this.openDialog(CapnhatNhomComponent, tam);
    }
    else
      this.ser.showWarn('Chưa được cấp quyền cập nhật nhóm camera!');
    // });
  }
  onAdd() {
    if (this.chkVaitroQuyen('camgroup_tao')) {
      let tam = {
        title: 'Thêm mới camera',
        data: [],
        //  prCode: this.pCode,
        btn_title: 'Lưu',
        shape: 'inbox',
        shapeTitle: 'plus-circle'
      }
      this.openDialog(CapnhatCameraComponent, tam);
    } else
      this.ser.showWarn('Chưa được cấp quyền tạo  camera!');
  }
  onDelete(e) {

    if (this.chkVaitroQuyen('camgroup_del')) {
      //let tam  = this.auth.userRoles;
      //  this.openDialog(XacnhanComponent, e.camGroupId);
    }
    else
      this.ser.showWarn('Không được xóa nhóm :' + e.camgroupName);
  };
  async deleteCamGroup(CamGroupId: any) {
    try {
      const res = await this.api.deleteCameraGroup(CamGroupId);
      if (res.code === 1) {

        this.ser.showSuccess('Xóa thành công nhóm : ' + CamGroupId);
      }
    }
    catch (e) {

      this.ser.showError(e);
    }


  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(Result => {
      this.dialogResult = Result;
      console.log(Result)
      //   if (t == CapnhatNhomComponent) {
      //  if (this.dialogResult) {
      this.GetAllGroupCameras();
      //   }
      //  } else if (t == ChoncameraComponent) {
      if (Result.length > 0)
        this.AssignCamera(s.camGroupId, Result);
      //  console.log(Result, s.camGroupId)
      //   } else if (t == XacnhanComponent) {
      //   if (Result)
      //     this.deleteCamGroup(s);
      //   this.GetAllGroupCameras();
      // }
    });
  }
  onGanCamera(e) {
    if (this.chkVaitroQuyen('assignCamerasToGroup')) {
      //  this.openDialog(ChoncameraComponent, e);
    }
    else
      this.ser.showWarn('Chưa được cấp quyền cập nhật nhóm camera!');
  }
  async AssignCamera(Id: string, cam) {
    if (this.chkVaitroQuyen('assignCamerasToGroup')) {
      console.log(Id, cam);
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
