import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClrDialogService, CLR_DIALOG_DATA } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-capnhat-camera',
  templateUrl: './capnhat-camera.component.html',
  styleUrls: ['./capnhat-camera.component.css']
})
export class CapnhatCameraComponent implements OnInit {
  orgList: any = [];
  selectedGroup: any = [];
  nhomCamera: any = [];
  GroupCamera: any = [];
  Server: any = [];

  maCamera: string;
  tenCamera: string;
  selectedServer: any;
  selectedCamGroup: any;
  selectedDonvi: any;
  quyen: string;
  options: string;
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
  signUpForm: FormGroup;
  constructor(private auth: AuthService, private fb: FormBuilder, @Inject(CLR_DIALOG_DATA) public data, private ser: ShareDataService, private api: ApiService, private _clrDialogService: ClrDialogService) {
    this.content = data.content;
    console.log(this.content)
    this.signUpForm = this.fb.group({
      Ma: ['', [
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
        Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      Nhom: ['', [
        // Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      donVi: ['', [
        // Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      Server: ['', [
        Validators.required,
        Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],

      IP: ['', [
        Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      port: ['', [
        Validators.required,
        Validators.minLength(4),
        Validators.maxLength(45),
      ]],
      portHls: ['', [
        Validators.required,
        Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      portVideo: ['', [
        Validators.required,
        Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      portMjpeg: ['', [
        Validators.required,
        Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      portWs: ['', [
        Validators.required,
        Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      portPtz: ['', []],
      http: ['', []],

    });

  }

  ngOnInit(): void {
    this.GetInfo();
  }

  // chkVaitroQuyen(q: string) {
  //   //  let q = 'get_all_roles_pers';
  //   let str = this.auth.userRoles.find(x => x.permissionId === q);
  //   if (str)
  //     return true;
  //   else
  //     return false;
  // }
  GetInfo() {
    this.nhomCamera = this.content.groupCamera;
    this.orgList = this.content.org;
    this.Server = this.content.server;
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
        Nhom: '',
        Server: '',
        donVi: '',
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
      //   this.getCurrentOrg(this.content.currentOrg);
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
    //  this.getColorClass();
    console.log(this.nhomCamera);
  }


  selectOrg(e) {

  }
  selectOption(e) {

  }
  selectGroupCam(e) { }

  selectServer(e) {

  }
  setData() {

  }
  getColorClass() { }
  onCapquyen() { }
}
