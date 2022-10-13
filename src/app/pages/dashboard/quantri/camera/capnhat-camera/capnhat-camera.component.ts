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
  codecInput: any = [];
  restreamHLS: any = [];
  restreamFILE: any = [];
  RestPhu: any = [];
  codecOutHLS: any = [];
  codecOutFILE: any = [];
  rateOutFile: any = [];
  sizeOutFile: any = [];
  codecOutWeb: any = [];
  ptzDisable: boolean = false;
  fileDisable: boolean = false;
  hlsDisable: boolean = false;
  webDisable: boolean = false;
  rtspDisable: boolean = false;
  mjpegDisable: boolean = false;
  phuDisable: boolean = false;
  meta: any = [];
  VideoOutputTypes: any = [];
  RecordingFPSs: any = [];
  RecordingResolutions: any = [];
  MjpegResolutions: any = [];
  RtspRestreamTypes: any = [];
  tamCodecOutPhu: any = [{ id: 0, value: 'None' }];
  OptionsCodec: any = []
  VideoCodecs: any = [];
  codec_Phu: any = [];
  codecOutFile: any = [];
  sizeOutMjpeg: any = [];
  resOutRtsp: any = [];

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
      nhan: ['', []],
      luongPhu: ['', []],
      rtsp: ['', [
        Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(60),
        // passwordMatchValidator('password')
      ]],
      codecInput: ['', []],
      checkPtz: ['', []],
      configPtz: ['', []],
      checkHLS: ['', []],
      restreamHLS: ['', []],
      codecOutHLS: ['', []],
      checkFILE: ['', []],
      restreamFILE: ['', []],
      codecOutFILE: ['', []],
      interval: ['', [Validators.required,

      Validators.maxLength(45),]],
      rateOutFile: ['', []],
      sizeOutFile: ['', []],
      typeOutFile: ['', [Validators.required]],
      checkWebSocket: ['', []],
      codecOutWeb: ['', []],
      resOutRtsp: ['', []],
      checkRTSP: ['', []],
      sizeOutMjpeg: ['', []],
      checkMJPEG: ['', []],
      rtspPhu: ['', []],
      codecPhu: ['', []],
      serverPhu: ['', []],
      RestPhu: ['', []],
      codec_Phu: ['', []],

    });

  }

  ngOnInit(): void {
    this.GetInfo();
    this.getMeta();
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
    this.signUpForm.controls.interval.setValue('300');
    this.signUpForm.controls.typeOutFile.setValue('mp4');
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyen = '';
      this.options = 'http://';
      this.clearControls();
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
  async getMeta() {
    // let userId = this.api.currentUserData.userInfo.userId;
    // let url = this.apiService.API_HOST + this.apiService.apiLists.getMeta;
    try {
      const res = await this.api.getAllMeta();
      this.meta = res.data;
      let tam = []
      this.meta.forEach(d => {
        if (d.metaId === 'VideoCodecs')
          tam.push(JSON.parse(d.metaValue))
        else if (d.metaId === 'VideoOutputTypes')
          this.VideoOutputTypes.push(JSON.parse(d.metaValue))
        else if (d.metaId === 'RecordingFPSs')
          this.RecordingFPSs.push(JSON.parse(d.metaValue))
        else if (d.metaId === 'RecordingResolutions')
          this.RecordingResolutions.push(JSON.parse(d.metaValue));
        else if (d.metaId === 'MjpegResolutions')
          this.MjpegResolutions.push(JSON.parse(d.metaValue));
        else if (d.metaId === 'RtspRestreamTypes')
          this.RtspRestreamTypes.push(JSON.parse(d.metaValue));
      })
      for (let i = 0; i < tam[0].length; i++) {
        this.VideoCodecs.push({ id: i, value: tam[0][i] });
        this.tamCodecOutPhu.push({ id: i + 1, value: tam[0][i] });
      }
      this.restreamHLS = this.VideoOutputTypes[0];
      this.restreamFILE = this.VideoOutputTypes[0];
      this.RestPhu = this.VideoOutputTypes[0];
      // this.codecOutWeb = this.VideoOutputTypes[0];

      this.rateOutFile = this.RecordingFPSs[0];
      this.sizeOutFile = this.RecordingResolutions[0];
      this.sizeOutMjpeg = this.MjpegResolutions[0];
      this.resOutRtsp = this.RtspRestreamTypes[0];
      // this.VideoCodecs.forEach(d => {
      //   let objIndex = this.VideoCodecs.findIndex(obj => obj.value == 'H264');
      //   this.VideoCodecs[objIndex].id = 1

      //   let obj_Index = this.VideoCodecs.findIndex((obj => obj.value == 'H265'));
      //   this.VideoCodecs[obj_Index].id = 2
      // })
      // this.VideoCodecs.forEach(d => {
      //   this.tamCodecOutPhu.push(d);
      // })
      console.log(this.RecordingFPSs, this.RtspRestreamTypes);
    }
    catch (err) {
      console.log(err);
    };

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
  getColorClass() {

  }
  onCapquyen() { }
  checkPtz() {
    if (this.signUpForm.controls.checkPtz.value == true) {
      this.ptzDisable = true;
    }
    else {
      this.ptzDisable = false;
      this.clearPtz();
    }
  }
  checkLuongPhu() {
    if (this.signUpForm.controls.luongPhu.value == true) {
      this.phuDisable = true;
    }
    else {
      this.phuDisable = false;
      this.clearPhu();
    }
  }
  checkHLS() {
    if (this.signUpForm.controls.checkHLS.value == true) {
      this.hlsDisable = true;
    }
    else {
      this.hlsDisable = false;
      this.clearHls();
    }
  }
  checkFILE() {
    if (this.signUpForm.controls.checkFILE.value == true) {
      this.fileDisable = true;
    }
    else {
      this.fileDisable = false;
      this.clearFile();
    }
  }
  checkWebSocket() {
    if (this.signUpForm.controls.checkWebSocket.value == true) {
      this.webDisable = true;
    }
    else {
      this.webDisable = false;
      this.clearWeb();
    }
  }
  checkRTSP() {
    if (this.signUpForm.controls.checkRTSP.value == true) {
      this.rtspDisable = true;
      // this.enablePtz = 1;
    }
    else {
      this.rtspDisable = false;
      this.clearrtsp();
    }
  }
  checkMJPEG() {
    if (this.signUpForm.controls.checkMJPEG.value == true) {
      this.mjpegDisable = true;
      // this.enablePtz = 1;
    }
    else {
      this.mjpegDisable = false;
      this.clearmjpeg();
    }
  }
  clearControls() {
    this.signUpForm.controls.Ma.setValue('');
    this.signUpForm.controls.Ten.setValue('');
    this.signUpForm.controls.Nhom.setValue('');
    this.signUpForm.controls.Server.setValue('');
    this.signUpForm.controls.donVi.setValue('');
    this.signUpForm.controls.nhan.setValue('');
    // this.signUpForm.controls.configPtz.setValue('');

    // this.signUpForm.controls.checkPtz.setValue(false);
    // this.signUpForm.controls.RestPhu.setValue(false);
    this.signUpForm.controls.checkPtz.setValue(false);
    this.clearPtz();
    this.signUpForm.controls.luongPhu.setValue(false);
    this.clearPhu();
    this.signUpForm.controls.checkHLS.setValue(false);
    this.clearHls();
    this.signUpForm.controls.checkFILE.setValue(false);
    this.clearFile();


    this.signUpForm.controls.checkMJPEG.setValue(false);
    this.clearmjpeg();
    this.signUpForm.controls.checkRTSP.setValue(false);
    this.clearrtsp();
    this.signUpForm.controls.checkWebSocket.setValue(false);
    this.clearWeb();

  }
  clearWeb() {
    this.signUpForm.controls.codecOutWeb.setValue("")
  }
  clearmjpeg() {
    this.signUpForm.controls.sizeOutMjpeg.setValue("")
  }
  clearrtsp() {
    this.signUpForm.controls.resOutRtsp.setValue("")
  }
  clearPhu() {
    this.signUpForm.controls.rtspPhu.setValue("");
    this.signUpForm.controls.codecPhu.setValue("");
    this.signUpForm.controls.serverPhu.setValue("");
    this.signUpForm.controls.RestPhu.setValue("");
    this.signUpForm.controls.codec_Phu.setValue("");
    // this.OptionsCodecOutPhu = [];
  }
  clearHls() {
    this.signUpForm.controls.restreamHLS.setValue("");
    this.signUpForm.controls.codecOutHLS.setValue("")
    //  this.OptionsCodecOutHls = [];
  }
  clearFile() {
    this.signUpForm.controls.restreamFILE.setValue("");
    this.signUpForm.controls.rateOutFile.setValue("");
    this.signUpForm.controls.sizeOutFile.setValue("");
    this.signUpForm.controls.codecOutFILE.setValue("");
    // this.OptionsCodecOutFile = [];
  }
  clearPtz() {
    this.signUpForm.controls.configPtz.setValue("");
  }
  onClickRestPhu(e) {
    console.log(e.target.value);
    this.codec_Phu = e.target.value == 0 ? this.tamCodecOutPhu.filter(d => d.id == '0') : this.tamCodecOutPhu.filter(d => d.id == '1' || d.id == '2');
  }
  onclickrestreamHLS(e) {
    this.codecOutHLS = e.target.value == 0 ? this.tamCodecOutPhu.filter(d => d.id == '0') : this.tamCodecOutPhu.filter(d => d.id == '1' || d.id == '2');
  }
  onclickrestreamFILE(e) {
    this.codecOutFile = e.target.value == 0 ? this.tamCodecOutPhu.filter(d => d.id == '0') : this.tamCodecOutPhu.filter(d => d.id == '1' || d.id == '2');
  }
}
