import { Component, Inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { ClrDialogService, CLR_DIALOG_DATA } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';

function passwordMatchValidator(password: string): ValidatorFn {
  return (control: FormControl) => {
    console.log(control)
    if (!control || !control.parent) {
      return null;
    }
    return control.parent.get(password).value === control.value ? null : { mismatch: true };
  };
}
function customValidator(ip: string): ValidatorFn {
  // if (ip !== null || ip !== '') {
  // console.log(ip)
  return (control: FormControl) => {
    if (!control || !control.parent) {
      return null;
    }
    // console.log(control.parent.get(ip).value)
    if (control.parent.get(ip).value !== '') {
      const regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
      // const regex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
      if (regex.test(control.parent.get(ip).value)) {
        return null;
      }
    } else return null;

    return { ipError: true };
  };
  // }
}
function customdomainValidator(domain: string): ValidatorFn {
  return (control: FormControl) => {
    if (!control || !control.parent) {
      return null;
    }
    if (control.parent.get(domain).value !== '') {
      const regex = /^(?!.* .*)(?:[a-z0-9]{0,61}[a-z0-9]\.)+[a-z0-9]{0,61}[a-z0-9-]$/;
      if (regex.test(control.value)) {
        return null;
      }
    }
    else return null;
    // if (control.value == null)
    //   return null
    return { domainError: true };
  };
}
@Component({
  selector: 'app-capnhat-server',
  templateUrl: './capnhat-server.component.html',
  styleUrls: ['./capnhat-server.component.css']
})
export class CapnhatServerComponent implements OnInit {
  content: any;
  title = '';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  selected: any = [];
  selectedDonvi: any = [];
  quyen: string;
  TheResult: any = [];
  selectedGroup: any;
  //dialogResult: string;
  // selectedCam: any = [];
  signUpForm: FormGroup;
  orgList: any = []
  orgSelected: any = [];
  options: string;
  focusSelectGroup: boolean;
  modal: boolean = true;
  public is_edit: boolean = true;
  constructor(private fb: FormBuilder, @Inject(CLR_DIALOG_DATA) public data, private ser: ShareDataService, private api: ApiService, private _clrDialogService: ClrDialogService) {
    this.content = data.content;
    this.signUpForm = this.fb.group({
      ma: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(24)
      ]],
      Ten: ['', [
        Validators.required,
        // Validators.minLength(3),
        Validators.maxLength(45)
      ]],
      Mota: ['', [
        // Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      domain: ['', [
        Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(45),
        customdomainValidator('domain'),
        // passwordMatchValidator('password')
      ]],
      IP: ['', [
        Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(18),
        customValidator('IP'),
        // passwordMatchValidator('password')
      ]],
      port: ['', [
        Validators.required,
        Validators.min(10),
        Validators.max(65535),
      ]],
      portHls: ['', [
        Validators.required,
        Validators.min(10),
        Validators.max(65535),
        // passwordMatchValidator('password')
      ]],
      portVideo: ['', [
        Validators.required,
        Validators.min(10),
        Validators.max(65535),
        // passwordMatchValidator('password')
      ]],
      portMjpeg: ['', [
        Validators.required,
        Validators.min(10),
        Validators.max(65535),
        // passwordMatchValidator('password')
      ]],
      portWs: ['', [
        Validators.required,
        Validators.min(10),
        Validators.max(65535),
        // passwordMatchValidator('password')
      ]],
      portPtz: ['', []],
      http: ['', []],

    });
  }

  ngOnInit(): void {
    this.GetInfo();
    // this.refresh_Org();
  }
  getCurrentOrg(curOrg: any) {
    let tam = [];
    if (curOrg.length > 0) {
      curOrg.forEach(d => {
        tam.push(d.orgId);
      });
    }
    if (tam.length > 0) {
      this.content.orgList.forEach(x => {
        if (tam.includes(x.orgId)) {
          this.selected.push(x);
        }
      })
    }
    else
      this.selected = [];
    //  console.log(this.selected, tam)
  }
  GetInfo() {
    this.orgList = this.content.orgList;
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyen = '';
      this.options = 'http://';
      this.selectedGroup = {
        ma: '',
        Ten: '',
        Mota: '',
        domain: '',
        ip: '',
        port: '',
        portHls: '',
        portVideo: '',
        portMjpeg: '',
        portWs: '',
        portPtz: '',
        // cameraIds: [],
      }
    } else {

      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.signUpForm.get('ma').disable();
      this.getCurrentOrg(this.content.currentOrg);
      let tam = this.content.data.domain.substr(this.content.data.domain.search('//') + 2);
      this.options = this.content.data.domain.substr(0, this.content.data.domain.search('//') + 2);
      this.selectedGroup = {
        ma: this.content.data.serverId,
        Ten: this.content.data.serverName,
        Mota: this.content.data.serverDescription,
        domain: tam, //this.content.data.domain,
        ip: this.content.data.ipAddress,
        port: this.content.data.port,
        portHls: this.content.data.hlsPublicPort,
        portVideo: this.content.data.videoPublicPort,
        portMjpeg: this.content.data.mjpegPublicPort,
        portWs: this.content.data.wsStreamPublicPort,
        portPtz: this.content.data.wsPtzPublicPort,
      }
    }
    // this.getColorClass();
    //  console.log(this.options);
  }

  selectedFormGroup() {

  }
  async setData() {
    let res: any;


    console.log(this.selected);
    // console.log(serverId, serverName, serverDescription, ipAddress, domain
    //   , port, hlsPublicPort, videoPublicPort, mjpegPublicPort, wsStreamPublicPort, wsPtzPublicPort, orgIds)
    // }
    if (!this.ser.checkIfAllControlsAreValid(this.signUpForm) && this.selected == null) {
      this.ser.showInfo("Vui lòng kiểm tra thông tin (*) !");
      this.modal = true;
    } else {
      let serverId = this.selectedGroup.ma;
      let serverName = this.selectedGroup.Ten;
      let serverDescription = this.selectedGroup.Mota;
      let ipAddress = this.selectedGroup.ip;
      let domain = this.options + this.selectedGroup.domain;
      let port = this.selectedGroup.port.toString();
      let hlsPublicPort = this.selectedGroup.portHls.toString();
      let videoPublicPort = this.selectedGroup.portVideo.toString();
      let mjpegPublicPort = this.selectedGroup.portMjpeg.toString();
      let wsStreamPublicPort = this.selectedGroup.portWs.toString();
      let wsPtzPublicPort = this.selectedGroup.portPtz !== null ? this.selectedGroup.portPtz.toString() : '';
      let orgIds = this.getOrg(this.selected);
      try {
        if (this.title == 'Thêm mới server') {
          res = await this.api.createServers(serverId, serverName, serverDescription, ipAddress, domain
            , port, hlsPublicPort, videoPublicPort, mjpegPublicPort, wsStreamPublicPort, wsPtzPublicPort, orgIds);
          console.log(res)
          if (res.code === 1) {
            this.ser.showSuccess('Thêm mới thành công!');
            this.modal = false;
            this.ser.transferData('InsertServer', 'true');
          } else {
            this.ser.showWarn('Không cập nhật được tới database!');
            this.TheResult.push('false');
            this.modal = true;
          }
        } else {
          res = await this.api.updateServers(serverId, serverName, serverDescription, ipAddress, domain
            , port, hlsPublicPort, videoPublicPort, mjpegPublicPort, wsStreamPublicPort, wsPtzPublicPort, orgIds);
          console.log(res)
          if (res.code === 1) {
            this.TheResult.push('true');
            this.ser.showSuccess('Cập nhật thành công!');
            this.modal = false;
            this.ser.transferData('InsertServer', 'true');
          } else {
            this.ser.showWarn('Không cập nhật được tới database!');
            this.TheResult.push('false');
            this.modal = true;
          }
        }
      }
      catch (er) {
        this.ser.showError('Lỗi: ' + er);
        this.TheResult.push('false');
        this.modal = true;
      }
    }
  }
  getOrg(org: any) {
    let orgId: any = [];
    if (org.length > 0) {
      org.forEach(d => {
        orgId.push(d.orgId);
      });
    }
    return orgId;
  }
  private onchkData() {
    let s: string = '';
    if (this.selectedGroup.ma === '') {
      s = 'Chưa nhập mã máy chủ';
      // else if (!this.chkEmail(this.selected.email)) {
      //   if (s === '')
      //     s = 'Email chưa chuẩn!';
      //   else
      //     s = s + ', Email chưa chuẩn!'

    }

    return s;
  }
  selectionChanged(e) {
    console.log(e);
    this.orgSelected = [];
    e.forEach(el => {
      this.orgSelected.push({
        orgId: el.orgId,
        orgDescription: el.orgDescription,
        parentCode: el.parentCode,
      })
    });
    // this.len = this.orgSelected.length;
  }
}
