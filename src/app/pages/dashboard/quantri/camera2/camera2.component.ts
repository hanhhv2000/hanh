import { Component, OnInit, Inject, ViewChild, ViewChildren, ElementRef, QueryList, Renderer2 } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { CLR_DIALOG_DATA, ClrDialogRef, ClrDialogService } from 'clr-dialog';
import { CammeraChinhComponent } from '../camera/cammera-chinh/cammera-chinh.component';
import { CapnhatCameraComponent } from '../camera/capnhat-camera/capnhat-camera.component';
import { ApiService } from 'src/app/services/api.service';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ClrForm } from '@clr/angular';
import { AuthService } from 'src/app/services/auth.service';
import { Capnhatcamera2Component } from './capnhatcamera2/capnhatcamera2.component';
import { XacnhanComponent } from 'src/app/utilities/modal/xacnhan/xacnhan.component';


const dichvu = ['hls', 'file', 'rtsp', 'ws', 'rtmp'];

function IPValidator(ip: string): ValidatorFn {
  return (control: FormControl) => {
    if (!control || !control.parent) {
      return null;
    }
    if (control.parent.get(ip).value !== '') {
      const regex = /(^\s*((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))\s*$)/;
      //  const regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
      if (regex.test(control.parent.get(ip).value)) {
        return null;
      }
    } else return null;

    return { ipError: true };
  };
  // }
}
@Component({
  selector: 'app-camera2',
  templateUrl: './camera2.component.html',
  styleUrls: ['./camera2.component.css']
})
export class Camera2Component implements OnInit {
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  modal: boolean = true;
  content: any;
  title = '';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  signUpForm: FormGroup;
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
  bands: any = [];
  OptionsType: any = [{ id: 0, value: 'mp4' }];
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
  @ViewChild(ClrForm) frm: ClrForm;
  loading: boolean = false;
  streamCamera: any = [];
  inputStream: boolean = false;
  outputStream: boolean = false;
  streamUpdate: any = [];
  streamCom: any = [];

  inputArr: any = [];
  coreVer: number;
  // outputArr: any = [];

  constructor(private auth: AuthService, @Inject(CLR_DIALOG_DATA) public data, private fb: FormBuilder, private _clrDialogService: ClrDialogService,
    public dialogRef: ClrDialogRef<CapnhatCameraComponent>,
    private api: ApiService, private ser: ShareDataService,
    private elementRef: ElementRef,
    private renderer: Renderer2) {
    this.content = data.content;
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
      Nhom: ['', [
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
      donVi: ['', [
        // Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(60),
        // passwordMatchValidator('password')
      ]],
      kinhdo: ['', [
        Validators.min(102),
        Validators.max(110),
      ]],
      vido: ['', [
        Validators.min(8),
        Validators.max(24),
      ]],
      diachi: ['', [
        // Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(80),
        // passwordMatchValidator('password')
      ]],
      nhan: ['', []],
      chungloai: ['', []],

      checkPtz: ['', []],
      addressPtz: ['', [Validators.maxLength(18), IPValidator('addressPtz'),]],
      portPtz: ['', [Validators.min(10), Validators.max(65535),]],
      userPtz: ['', [Validators.maxLength(18)]],
      passPtz: ['', []],

      luongPhu: ['', []],
      rtspPhu: ['', []],
      codecPhu: ['', []],
      serverPhu: ['', []],
      RestPhu: ['', []],
      codec_Phu: ['', []],

      rtsp: ['', [
        Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(260),
        // passwordMatchValidator('password')
      ]],
      codecInput: ['', []],

      checkHLS: ['', []],
      restreamHLS: ['', []],
      codecOutHLS: ['', []],

      checkFILE: ['', []],
      restreamFILE: ['', []],
      codecOutFILE: ['', []],
      interval: ['', [Validators.maxLength(5),]],
      rateOutFile: ['', []],
      sizeOutFile: ['', []],
      typeOutFile: ['', []],

      checkMJPEG: ['', []],
      sizeOutMjpeg: ['', []],

      checkRTSP: ['', []],
      resOutRtsp: ['', []],

      checkWebSocket: ['', []],
      codecOutWeb: ['', []],
    });

  }

  ngOnInit(): void {
    this.GetInfo();
    this.getMeta();
    this.GetAllGroupCameras();
  }

  GetInfo() {
    //  this.nhomCamera = this.content.camGroupId;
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
      this.signUpForm.get('Ma').disable();
      this.coreVer = this.content.core;
      // // this.signUpForm.controls.Ma.setValue()
      this.selectedCamera(this.content.data);
    }
    //  this.getColorClass();
    //console.log(this.content);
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
            //  cameraList: s,
            camGroupId: tam[i].camGroupId,
            camGroupName: tam[i].camGroupName,
            // camGroupDescription: tam[i].camGroupDescription,
            // createdOn: tam[i].createdOn
          }
          //  Object.assign(unq[i], { roleId: t[0], roleDescription: ar[0] });
          //})
          this.nhomCamera.push(r);
        }
        //     this.data = this.onCreateArr(unq);

      }
      //  console.log(this.data)
    }
    else {
      this.ser.showWarn('Chưa được cấp quyền!');
      this.data = [];
    }
  }
  async getMeta() {
    try {
      const res = await this.api.getAllMeta();
      this.meta = res.data;
      let tam = [];
      let s: any = [];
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
        else if (d.metaId === 'VideoBrands') {
          s = JSON.parse(d.metaValue);
        }
      })
      const arr = s.map(object => object);
      for (var i = 0; i < arr.length; i++) {
        this.bands.push({ value: arr[i].id, text: arr[i].value });
      }
      console.log(tam);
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
      // console.log(this.bands)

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
  selectedCamera(d: any) {
    console.log(d)
    // this.streamCamera = [];
    this.clearControls();
    this.signUpForm.controls.Ma.setValue(d.cameraId);
    this.signUpForm.controls.Ten.setValue(d.cameraDescription);
    this.signUpForm.controls.Nhom.setValue(d.camGroupId);
    this.signUpForm.controls.Server.setValue(d.serverId);
    this.signUpForm.controls.donVi.setValue(d.organizationIds);
    this.signUpForm.controls.nhan.setValue(d.tag);
    this.signUpForm.controls.diachi.setValue(d.address);
    this.signUpForm.controls.kinhdo.setValue(d.long);
    this.signUpForm.controls.vido.setValue(d.lat);
    this.signUpForm.controls.chungloai.setValue(d.brand);
    d.input.forEach(i => {
      this.streamCamera.push(i);
    })
    this.streamCamera = this.showOutputNum(this.streamCamera);
    // console.log('stream:', this.streamCamera);
  }
  async submit() {
    //  console.log('tam ', this.signUpForm.controls.codecOutFILE.value);
    //this.inputArr.
    let body: any = {
      cameraID: this.signUpForm.controls.Ma.value,
      cameraDescription: this.signUpForm.controls.Ten.value,
      camGroupID: parseInt(this.signUpForm.controls.Nhom.value),
      serverID: this.signUpForm.controls.Server.value,
      orgID: [this.signUpForm.controls.donVi.value],
      tag: this.signUpForm.controls.nhan.value == undefined ? '' : this.signUpForm.controls.nhan.value,
      // camBrand: this.signUpForm.controls.chungloai.value,
      long: this.signUpForm.controls.kinhdo.value == null ? '' : this.signUpForm.controls.kinhdo.value.toString(),
      lat: this.signUpForm.controls.vido.value == null ? '' : this.signUpForm.controls.vido.value.toString(),
      address: this.signUpForm.controls.diachi.value,
      //input: []
    }
    let res: any;
    this.streamUpdate = [];
    try {
      if (this.content.data.length === 0) {
        body.camBrand = this.signUpForm.controls.chungloai.value;
        this.streamCamera.forEach((d, idx) => {
          let tam = [];
          d.output.forEach((o, index) => {
            if (o.hls?.enable == 1) {
              tam.push({
                service: 'hls',
                config: {
                  codec: o.hls.config.codec,
                  outputNum: index + 1
                }
              })
            }
            if (o.file?.enable == 1) {
              tam.push({
                service: 'file',
                config: {
                  codec: o.file.config.codec,
                  interval: o.file.config.interval,           // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
                  rate: o.file.config.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
                  size: o.file.config.size,
                  type: o.file.config.type,
                  outputNum: index + 1
                },
              })
            }
            //}
            //}
            if (o.rtsp?.enable == 1) {
              tam.push({
                service: 'rtsp',
                config: {
                  size: o.rtsp.config.size,
                  codec: o.rtsp.config.codec,
                  outputNum: index + 1
                }
              })
            }
            if (o.ws?.enable == 1) {
              tam.push({
                service: 'ws',
                config: {
                  codec: o.ws.config.codec,
                  size: o.ws.config.size,
                  outputNum: index + 1
                }
              })
            }
            if (o.rtmp?.enable == 1) {
              tam.push({
                service: 'rtmp',
                config: {
                  codec: o.rtmp.config.codec,
                  size: o.rtmp.config.size,
                  outputNum: index + 1
                }
              })
            }

          })
          this.streamUpdate.push({
            codec: d.codec,
            note: d.note,
            rtsp: d.rtsp,
            output: tam
          });
        })
        body.input = this.streamUpdate;
        res = await this.api.create_Camera(body);
        console.log(res)
        if (res.code == 1) {
          this.ser.showSuccess('Tạo mới camera thành công!');
          this.modal = false;
          this.dialogRef.close({ data: true })
          // this.ser.transferData('InsertCamera', 'true');
        }
        else {
          this.ser.showWarn('Tạo mới camera không thành công! ' + res.msg);
          this.modal = true;
        }
      }
      else {
        // this.streamCom = [];

        // if (this.streamCamera.length > 0) {
        //   this.streamCamera.forEach(d => {
        //     this.streamCom.push(d);
        //   })
        // }
        // const streamDel = this.findStreamInData(this.streamCamera, this.content.data);
        // console.log('streamDel', streamDel);
        // if (streamDel.length > 0) {
        //   streamDel.forEach(e => {
        //     const aT = this.getItemDelete(e);
        //     this.streamCom.push(e);
        //   })
        // }
        // console.log('CHUNG', this.streamCom);
        body.brand = this.signUpForm.controls.chungloai.value
        this.streamCamera.forEach((d, index) => {
          let arrTam = [];
          d.output.forEach((l, idx) => {
            const key = Object.keys(l);
            arrTam.push(key[0]);
            switch (key[0]) {
              case 'hls':
                l.hls.outputNum = 1;
                break;
              case 'file':
                l.file.outputNum = 1;
                break;
              case 'rtsp':
                l.rtsp.outputNum = 1;
                break;
              case 'rtmp':
                l.rtmp.outputNum = 1;
                break;
              case 'ws':
                l.ws.outputNum = 1;
                break;
            }
            // if (l.hls?.enable == 1)
            //   l.hls.outputNum = 1;
            // if (l.file?.enable == 1)
            //   l.file.outputNum = 1;
            // if (l.rtsp?.enable == 1)
            //   l.rtsp.outputNum = 1;
            // if (l.ws?.enable == 1)
            //   l.ws.outputNum = 1;
          })
          const temp = {
            Note: d.note == undefined ? JSON.stringify(index + 1) : JSON.stringify(d.note),
            SourceCodec: d.codec,
            ProfileID: d.profileID,
            RTSP: d.rtsp,
            output: d.output
          }
          this.streamUpdate.push(temp);
        })
        body.profileList = this.streamUpdate;
        res = await this.api.updateCameraV2(body);
        if (res.code == 1) {
          this.ser.showSuccess('Cập nhật camera thành công!');
          this.modal = false;
          this.dialogRef.close({ data: true })
        }
        else {
          console.log('res ', res)
          this.ser.showWarn('Cập nhật camera không thành công!');
          this.modal = true;
        }
      }
      console.log('body insert:', body);
    } catch (er) {
      console.log(er);
    }
  }
  getFormatUpdate(arr, obj) {
    let tam = [];
    for (var i = 0; i < arr.length; i++) {
      for (let j = 0; j < obj.length; j++) {
        if (arr[i] == obj[j])
          tam.push(arr[i]);
      }
    }
    return tam;
  }
  getColorClass() {

  }
  formatCameraUpdate(c: any) {
    const tam: any = [];
    if (c.output.length > 0) {
      c.output.forEach(d => {
        switch (d.service) {
          case 'hls':
            tam.push({
              hls: {
                outputID: d.outputID,
                outputNum: d.config.outputNum,
                enable: 1,
                config: {
                  codec: d.config.codec
                },
              }
            });
            break;
          case 'file':
            tam.push({
              file: {
                outputID: d.outputID,
                outputNum: d.config.outputNum,
                enable: 1,
                config: {
                  codec: d.config.codec,
                  interval: d.config.interval,
                  rate: d.config.rate,
                  size: d.config.size,
                  type: d.config.type
                },
              }
            });
            break;
          case 'rtsp':
            tam.push({
              rtsp: {
                outputID: d.outputID,
                outputNum: d.config.outputNum,
                enable: 1,
                config: {
                  size: d.config.size,
                  codec: d.config.codec
                },
              }
            });
            break;
          case 'ws':
            tam.push({
              ws: {
                outputID: d.outputID,
                outputNum: d.config.outputNum,
                enable: 1,
                config: {
                  codec: 'H264',
                  size: d.config.codec
                },
              }
            });
            break;
        }
      })
    }
    return {
      Note: JSON.stringify(c.note),
      SourceCodec: c.code,
      RTSP: c.rtsp,
      ProfileID: c.profileID,
      output: [{

      }
      ]

    }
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
      this.signUpForm.controls.typeOutFile.setValue(0);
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
    this.signUpForm.controls.kinhdo.setValue('');
    this.signUpForm.controls.vido.setValue('');
    this.signUpForm.controls.diachi.setValue('');
    this.signUpForm.controls.chungloai.setValue('');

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
    this.signUpForm.controls.addressPtz.setValue("");
    this.signUpForm.controls.portPtz.setValue("");
    this.signUpForm.controls.userPtz.setValue("");
    this.signUpForm.controls.passPtz.setValue("");
  }
  onClickRestPhu(e) {
    // console.log(e.target.value);
    this.codec_Phu = e.target.value == 0 ? this.tamCodecOutPhu.filter(d => d.id == '0') : this.tamCodecOutPhu.filter(d => d.id == '1' || d.id == '2');
  }
  onclickrestreamHLS(e) {
    this.codecOutHLS = e == 0 ? this.tamCodecOutPhu.filter(d => d.id == '0') : this.tamCodecOutPhu.filter(d => d.id == '1' || d.id == '2');
  }
  onclickrestreamFILE(e) {
    this.codecOutFile = e.target.value == 0 ? this.tamCodecOutPhu.filter(d => d.id == '0') : this.tamCodecOutPhu.filter(d => d.id == '1' || d.id == '2');
  }
  chkVaitroQuyen(q: string) {
    let str = this.auth.userRoles.find(x => x.permissionId === q);
    if (str)
      return true;
    else
      return false;
  }
  onAdd() {
    if (this.chkVaitroQuyen('cam_create')) {
      let tua = 'Thêm mới luồng';
      const tamData: any = [];
      let tam = {
        title: tua,
        data: tamData,
        // prCode: this.pCode,
        btn_title: 'Lưu',
        shape: 'inbox',
        shapeTitle: 'plus-circle'
      }
      this.openDialog(Capnhatcamera2Component, tam);

    }
    else
      this.ser.showWarn('Chưa có quyền tạo mới!');
  }
  onAddBando() {
    if (this.chkVaitroQuyen('cam_create')) {
      let tua = this.title == 'Thêm mới camera' ? 'Thêm mới' : 'Cập nhật';
      const tamData: any = this.title == 'Thêm mới camera' ? [] : this.content.data;
      let tam = {
        title: tua,
        data: tamData,
        // prCode: this.pCode,
        btn_title: 'Lưu',
        shape: 'inbox',
        shapeTitle: 'world'
      }
      this.openDialog(CammeraChinhComponent, tam);

    }
    else
      this.ser.showWarn('Chưa có quyền tạo mới!');
  }
  onEdit(e) {
    if (this.chkVaitroQuyen('cam_update')) {
      // console.log(e);
      let tam = {
        title: 'Cập nhật luồng',
        data: e,
        btn_title: 'Đồng ý',
        shape: 'storage',
        shapeTitle: 'wrench',

      }
      this.openDialog(Capnhatcamera2Component, tam);
    }
    else
      this.ser.showWarn('Chưa được cấp quyền cập nhật camera!');
    // });
  }
  onDelete(e) {
    if (this.chkVaitroQuyen('cam_delete')) {
      //let tam  = this.auth.userRoles;
      this.openDialog(XacnhanComponent, e);
    }
    else
      this.ser.showWarn('Không cấp quyền xóa camera: ');
  };
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      const tam = result.data;
      if (tam !== undefined) {
        switch (t) {
          case Capnhatcamera2Component:
            if (s.title == 'Thêm mới luồng') {
              tam.input.forEach((d, idx) => {
                this.streamCamera.push(d);
              })
            }
            else {
              for (let i = 0; i < this.streamCamera.length; i++) {
                if (this.streamCamera[i].profileID == tam.input[0].profileID) {
                  this.streamCamera[i] = tam.input[0];
                }
              }
            }
            break;
          case XacnhanComponent:
            if (tam) {
              console.log(s, this.content.data);
              const idx = this.streamCamera.findIndex(luong => luong.note.num === s.note.num);
              if (idx > -1)
                this.streamCamera.splice(idx, 1);
              // if (this.content.data.length > 0) {
              // let k = s.filter(v => v.outputID !== undefined);
              // console.log('h', k);
              // let resfile = this.getItemDelete(this.content.data.input[idx], 'file');
              // console.log('resfile', resfile);
              // if (Object.keys(resfile).length !== 0) {
              // console.log("No properties");
              // body.input[0].output.push(this.convertFormatToInsert(resfile, 'file', this.content.data));
              // }
              // }
            }
            break;
          case CammeraChinhComponent:
            let res = tam.address.residential == null ? '' : tam.address.residential + ', ';
            let duong = tam.address.road == null ? '' : this.convertDuong(tam.address.road) + ', ';
            let phuong = tam.address.suburb == null ? '' : this.convertPhuong(tam.address.suburb) + ', ';
            let quan = tam.address.city_district == null ? '' : this.convertQuan(tam.address.city_district) + ', ';
            let tp = tam.address.city == null ? '' : this.convertCity(tam.address.city);
            this.signUpForm.controls.vido.setValue(parseFloat(tam.lat).toFixed(6));
            this.signUpForm.controls.kinhdo.setValue(parseFloat(tam.lon).toFixed(6));
            this.signUpForm.controls.diachi.setValue(res + duong + phuong + quan + tp);
            break;
        }

        this.streamCamera.forEach((d, index) => {
          const service = [];
          d.note.num = index + 1;
          d['service'] = service;
          d.output.forEach((o, idx) => {
            if (o.hls?.enable == 1) {
              d.service.push({ numOut: idx + 1, dichvu: 'hls' })
            }
            if (o.file?.enable == 1)
              d.service.push({ numOut: idx + 1, dichvu: 'file' });
            if (o.rtsp?.enable == 1)
              d.service.push({ numOut: idx + 1, dichvu: 'rtsp' });
            if (o.ws?.enable == 1)
              d.service.push({ numOut: idx + 1, dichvu: 'ws' });
          })

        })
        console.log(this.streamCamera);
      }
    });
  }
  checkSevice(tam: any, str: string) {
    return tam.input[0].output.some(el => el.service === str);
  }
  convertPhuong(p: string) {
    let position = p.search("Ward");
    if (position == 0)
      p = p.replace("Ward", "Phường")
    else {
      if (p.includes('Ward') || p.includes('ward')) {
        return 'Phường ' + p.substring(0, p.length - 4);
      }
    }
    return p;

  }
  convertQuan(q: string) {
    let position = q.search("District");
    if (position == 0) {
      if (q.includes('District') || q.includes('district')) {
        return q.replace('District', 'Quận');
      }
    }
    else {
      return 'Quận ' + q.substring(0, q.length - 8);
    }
    return q;

  }
  convertDuong(d: string) {
    if (d.includes('Street')) {
      return 'Đường ' + d.substring(0, d.length - 6);
    } else if (d.includes('Road'))
      return 'Đường ' + d.substring(0, d.length - 4);
    else
      return d;

  }
  convertCity(q: string) {
    let position = q.search("City");
    if (position == 0) {
      if (q.includes('City') || q.includes('City')) {
        return q.replace('City', 'Tp');
      }
    }
    else {
      return 'Tp ' + q.substring(0, q.length - 4);
    }
    return q;

  }
  showOutputNum(streamCamera: any) {
    let luongCam: any = streamCamera
    luongCam.forEach((d, index) => {
      const service = [];
      d.note.num = index + 1;
      d['service'] = service;
      d.output.forEach((o, idx) => {
        if (o.hls?.enable == 1) {
          d.service.push({ numOut: idx + 1, dichvu: 'hls' })
        }
        if (o.file?.enable == 1)
          d.service.push({ numOut: idx + 1, dichvu: 'file' });
        if (o.rtsp?.enable == 1)
          d.service.push({ numOut: idx + 1, dichvu: 'rtsp' });
        if (o.ws?.enable == 1)
          d.service.push({ numOut: idx + 1, dichvu: 'ws' });
        if (o.rtmp?.enable == 1)
          d.service.push({ numOut: idx + 1, dichvu: 'rtmp' });
      })

    })
    return luongCam;
  }
  ngAfterViewInit() {
    // let tam: any;
    const clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    const clrVerticalFilter = clrVerticalNav.getElementsByTagName('clr-dg-filter');
    for (let i = 0; i < clrVerticalFilter.length; i++) {
      const clrFilter = clrVerticalFilter[i].getElementsByTagName('button')[0];
      clrFilter.addEventListener('click', this.on_click.bind(this))
    }
  }
  on_click(e: any) {
    setTimeout(() => {
      const bodyElement = this.getBodyElement(this.elementRef.nativeElement);
      const tam = bodyElement.getElementsByClassName('datagrid-filter clr-popover-content ng-star-inserted');
      if (tam.length > 0) {
        const Vertical = tam[0].getElementsByTagName('input')[0];
        Vertical.setAttribute("placeholder", "Lọc");
        Vertical.setAttribute("aria-label", "Lọc");
      }
    }, 30);
  }
  getParentNode(node) {
    //make sure you inject Render2 inside constructor.
    return this.renderer.parentNode(node);
  }

  getBodyElement(element) {
    let currentElement = element;
    // below can be optimised to have single `getParentNode` method call.
    while (this.getParentNode(currentElement) && this.getParentNode(currentElement).nodeName != 'HTML') {
      currentElement = this.getParentNode(currentElement)
    }
    return currentElement
  }
  getItemDelete(h: any) {
    // let tam = {};
    // let b:any = h.output;
    // console.log('content', this.content.data);
    for (let i = 0; i < h.output.length; ++i) {
      const key = Object.keys(h.output[i]);
      console.log('houtput', h.output[i], key);
      // let output = this.content.data.output[i][`${key[0]}`];
      let check = false;
      switch (key[0]) {
        case 'hls':
          h.output[i].hls.enable = 0;
          // h.output[i].hls.outputNum = 1;
          break;
        case 'file':
          h.output[i].file.enable = 0;
          // h.output[i].file.outputNum = 1;
          break;
        case 'rtsp':
          h.output[i].rtsp.enable = 0;
          // h.output[i].rtsp.outputNum = 1;
          break;
        case 'rtmp':
          h.output[i].rtmp.enable = 0;
          // h.output[i].rtmp.outputNum = 1;
          break;
        case 'ws':
          h.output[i].ws.enable = 0;
          // h.output[i].ws.outputNum = 1;
          break;
      }
      // if(h.output[i]=='hls')
      // {
      //   h.output[i].hls.enable =0;
      // }
      // for (let x = 0; x < h.length; ++x) {
      //   if (h[x].outputID != output.outputID) {
      //     check = true; break;
      //   }
      // }
      //   if (check) {
      //     switch (dichvu) {
      //       case 'hls':
      //         tam = {
      //           codec: output.config.codec,
      //           enable: 0,
      //           link: output.link,
      //           outputID: output.outputID,
      //           outputNum: output.outputNum,
      //           profileID: this.content.data.profileID
      //         }
      //         break;
      //       case 'file':
      //         tam = {
      //           file: {
      //             enable: 0,
      //             outputID: output.outputID,
      //             outputNum: output.outputNum,
      //             codec: output.config.codec,
      //             interval: output.config.interval,           // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
      //             rate: output.config.rate,//output.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
      //             size: output.config.size,// output.size,
      //             type: output.config.type,
      //             profileID: this.content.data.profileID
      //           }
      //         }
      //         break;
      //       case 'rtsp':
      //         tam = {
      //           rtsp: {
      //             enable: 0,
      //             outputID: output.outputID,
      //             outputNum: output.outputNum,
      //             size: output.config.size,//output.size,
      //             codec: output.config.codec,
      //             link: output.link,
      //             profileID: this.content.data.profileID
      //           }
      //         }
      //         break;
      //       case 'ws':
      //         tam = {
      //           ws: {
      //             enable: 0,
      //             outputID: output.outputID,
      //             outputNum: output.outputNum,
      //             codec: output.config.codec,
      //             size: output.config.size,//output.size,
      //             link: output.link,
      //             profileID: this.content.data.profileID
      //           }
      //         }
      //         break;
      //       case 'rtmp':
      //         tam = {
      //           rtmp: {
      //             enable: 0,
      //             outputID: output.outputID,
      //             outputNum: output.outputNum,
      //             codec: output.config.codec,
      //             size: output.config.size,//output.size,
      //             link: output.link,
      //             profileID: this.content.data.profileID
      //           }
      //         }
      //         break;
      //     }
      //   }
      // }
    }
    return h;
  }
  findStreamInData(arr: any, data: any) {
    const tam: any = data.input.filter(d => d.profileID !== arr.profileID)
    console.log('filter', tam);
    return tam;
  }
}
