import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { ClrForm } from '@clr/angular';
import { ClrDialogService, CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { CammeraChinhComponent } from '../cammera-chinh/cammera-chinh.component';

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
  selector: 'app-capnhat-camera',
  templateUrl: './capnhat-camera.component.html',
  styleUrls: ['./capnhat-camera.component.css']
})
export class CapnhatCameraComponent implements OnInit {
  @ViewChild(ClrForm) frm: ClrForm;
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
  modal: boolean = true;
  bands: any = [];
  OptionsType: any = [{ id: 0, value: 'mp4' }];
  constructor(private auth: AuthService, private fb: FormBuilder, @Inject(CLR_DIALOG_DATA) public data
    , private ser: ShareDataService, private api: ApiService, private _clrDialogService: ClrDialogService,
    public dialogRef: ClrDialogRef<CapnhatCameraComponent>) {
    this.content = data.content;
    //  console.log(this.content)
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
    this.getMeta();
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
      // this.signUpForm.controls.Ma.setValue()
      this.selectedCamera(this.content.data);
    }
    //  this.getColorClass();
    // console.log(this.content.data);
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
    this.clearControls();
    this.signUpForm.controls.Ma.setValue(d.cameraId);
    this.signUpForm.controls.Ten.setValue(d.cameraDescription);
    // let group: any = this.nhomCamera.filter(a => a.camGroupId == d.camGroupId);
    // console.log(d);
    this.signUpForm.controls.Nhom.setValue(d.camGroupId);
    this.signUpForm.controls.Server.setValue(d.serverId);
    this.signUpForm.controls.donVi.setValue(d.organizationIds);
    this.signUpForm.controls.nhan.setValue(d.tag);
    this.signUpForm.controls.diachi.setValue(d.address);
    this.signUpForm.controls.kinhdo.setValue(d.long);
    this.signUpForm.controls.vido.setValue(d.lat);
    this.signUpForm.controls.chungloai.setValue(d.brand);

    if (d.ptz.enable == 1) {
      let ptz = JSON.parse(d.ptz.config);
      this.signUpForm.controls.checkPtz.setValue(true);
      this.signUpForm.controls.addressPtz.setValue(ptz.params.address);
      this.signUpForm.controls.userPtz.setValue(ptz.params.user);
      this.signUpForm.controls.passPtz.setValue(ptz.params.pass);
      this.signUpForm.controls.portPtz.setValue(ptz.params.port);
      this.ptzDisable = true;
      // this.signUpForm.controls.checkPtz.setValue(d.ptz.enable == 1 ? true : false);
      // this.signUpForm.controls.configPtz.setValue(d.ptz.config);
    } else
      this.signUpForm.controls.checkPtz.setValue(false);

    // if (d.subChannel !== undefined) {
    //   this.signUpForm.controls.luongPhu.setValue(true);
    //   this.phuDisable = true;
    //   this.signUpForm.controls.rtspPhu.setValue(d.subChannel.rtsp);
    //   this.signUpForm.controls.codecPhu.setValue(d.subChannel.codec == 'H264' ? 0 : 1);
    //   this.signUpForm.controls.serverPhu.setValue(d.serverId);
    //   this.signUpForm.controls.RestPhu.setValue(d.subChannel.output.hls.config.restreamType);
    //   setTimeout(() => {
    //     this.codec_Phu = d.subChannel.output.hls.config.restreamType == '0' ? this.tamCodecOutPhu.filter(d => d.id == '0') : this.tamCodecOutPhu.filter(d => d.id == '1' || d.id == '2');
    //   }, 200);
    //   this.signUpForm.controls.codec_Phu.setValue(d.subChannel.output.hls.config.restreamType == '0' ? 0 : d.subChannel.output.hls.config.codec == 'H264' ? 1 : 2);
    // }
    // this.signUpForm.controls.rtsp.setValue(d.input.rtsp);
    // this.signUpForm.controls.codecInput.setValue(d.input.codec == 'H264' ? 0 : 1);
    //  console.log(d.input.codec);

    if (d.output.hls.enable == 1) {
      this.hlsDisable = true;
      this.signUpForm.controls.checkHLS.setValue(d.output.hls.enable == 1 ? true : false);
      this.signUpForm.controls.restreamHLS.setValue(d.output.hls.config.restreamType);
      setTimeout(() => {
        this.codecOutHLS = d.output.hls.config.restreamType == '0' ? this.tamCodecOutPhu.filter(d => d.id == '0') : this.tamCodecOutPhu.filter(d => d.id == '1' || d.id == '2');
      }, 200);
      //let codecOutHLS: any = this.codecOutHLS.filter(a => a.value == d.output.hls.config.codec);
      this.signUpForm.controls.codecOutHLS.setValue(d.output.hls.config.restreamType == '0' ? 0 : d.output.hls.config.codec == 'H264' ? 1 : 2);
      // }
      // console.log(codecOutHLS);
    } else
      this.signUpForm.controls.checkHLS.setValue(false);

    if (d.output.file.enable == 1) {
      this.fileDisable = true;
      this.signUpForm.controls.checkFILE.setValue(true);
      this.signUpForm.controls.restreamFILE.setValue(d.output.file.config.recordType)
      setTimeout(() => {
        this.codecOutFile = d.output.file.config.recordType == '0' ? this.tamCodecOutPhu.filter(c => c.id == '0') : this.tamCodecOutPhu.filter(c => c.id == '1' || c.id == '2');
        //  console.log(d.output.file.config.codec);
      }, 200);
      this.signUpForm.controls.codecOutFILE.setValue(d.output.file.config.recordType == '0' ? 0 : d.output.file.config.codec == 'H264' ? 1 : 2);
      this.signUpForm.controls.interval.setValue(d.output.file.config.interval);
      // let rate = this.rateOutFile.filter(r => d.id == d.output.file.config.rate);
      this.signUpForm.controls.rateOutFile.setValue(d.output.file.config.rate);
      //let size = this.sizeOutFile.filter(s => s.id == d.output.file.config.size);
      this.signUpForm.controls.sizeOutFile.setValue(d.output.file.config.size);
      this.signUpForm.controls.typeOutFile.setValue(d.output.file.config.fileType == 'mp4' ? 0 : '');
      // this.formGroup.controls.type.setValue(this.selectedCam.output.file.config.fileType == 'mp4' ? 0 : '');
    }
    if (d.output.mjpeg.enable == 1) {
      this.mjpegDisable = true;
      this.signUpForm.controls.checkMJPEG.setValue(true);
      // let mjpeg = this.sizeOutMjpeg.filter(m => m.id == d.output.mjpeg.config.size);
      this.signUpForm.controls.sizeOutMjpeg.setValue(d.output.mjpeg.config.size);
    }
    if (d.output.rtsp.enable == 1) {
      this.rtspDisable = true;
      this.signUpForm.controls.checkRTSP.setValue(true);
      // let rtsp = this.resOutRtsp.filter(m => m.id == d.output.rtsp.config.restreamType);
      this.signUpForm.controls.resOutRtsp.setValue(d.output.rtsp.config.restreamType)
      // this.signUpForm.controls.resOutRtsp.setValue({ id: d.output.rtsp.config.size, value: rtsp[0].value })
    }
    if (d.output.ws.enable == 1) {
      this.webDisable = true;
      this.signUpForm.controls.checkWebSocket.setValue(true);
      // let ws = this.VideoCodecs.filter(m=> m.id == d.output.ws.config.restreamType);
      this.signUpForm.controls.codecOutWeb.setValue(d.output.ws.config.codec == 'H264' ? 0 : 1);
    }

  }
  async submit() {
    //  console.log('tam ', this.signUpForm.controls.codecOutFILE.value);
    let body: any = {
      cameraId: this.signUpForm.controls.Ma.value,
      cameraDescription: this.signUpForm.controls.Ten.value,
      camGroupId: parseInt(this.signUpForm.controls.Nhom.value),
      serverId: this.signUpForm.controls.Server.value,
      organizationIds: [this.signUpForm.controls.donVi.value],
      tag: this.signUpForm.controls.nhan.value,
      brand: this.signUpForm.controls.chungloai.value,
      long: this.signUpForm.controls.kinhdo.value == null ? '' : this.signUpForm.controls.kinhdo.value.toString(),
      lat: this.signUpForm.controls.vido.value == null ? '' : this.signUpForm.controls.vido.value.toString(),
      address: this.signUpForm.controls.diachi.value,

      ptz: this.signUpForm.controls.checkPtz.value == true ? {
        enable: 1, //'' this.formGroup.controls.checkPtz.value,
        config: JSON.stringify({
          method: "connect",
          params: {
            address: this.signUpForm.controls.addressPtz.value,
            port: this.signUpForm.controls.portPtz.value == null ? '' : this.signUpForm.controls.portPtz.value.toString(),
            user: this.signUpForm.controls.userPtz.value,
            pass: this.signUpForm.controls.passPtz.value
          }
        })
      } : { enable: 0 },
      // ptz: {
      //   enable: this.signUpForm.controls.checkPtz.value == true ? 1 : 0,//'' this.signUpForm.controls.checkPtz.value,
      //   config: this.signUpForm.controls.configPtz.value
      // },
      subChannel: {  // Nếu không có luồng phụ thì không cần param này khi khai báo cam
        rtsp: this.signUpForm.controls.rtspPhu.value,
        codec: this.signUpForm.controls.codecPhu.value == 0 ? 'H264' : 'H265',             // Postman: Get meta by id "VideoCodecs"
        serverId: this.signUpForm.controls.serverPhu.value,
        output: {
          hls: {
            config: {
              codec: this.signUpForm.controls.codec_Phu.value == 1 ? 'H264' : 2 ? 'H265' : '',   // Postman: Get meta by id "VideoCodecs"
              restreamType: this.signUpForm.controls.RestPhu.value,        // Postman: Get meta by id "VideoOutputTypes". restreamType=0 thì codec='', restreamType=1 thì codec!=''
            },
          },
        },
      },
      input: {
        rtsp: this.signUpForm.controls.rtsp.value,
        codec: this.signUpForm.controls.codecInput.value == 0 ? 'H264' : 'H265',
      },
      output: {
        hls: {
          enable: this.signUpForm.controls.checkHLS.value == true ? 1 : 0,
          config: {
            codec: this.signUpForm.controls.codecOutHLS.value == 1 ? 'H264' : 2 ? 'H265' : '',
            restreamType: this.signUpForm.controls.restreamHLS.value,
          }
        },
        file: {
          enable: this.signUpForm.controls.checkFILE.value == true ? 1 : 0,
          config: {
            codec: this.signUpForm.controls.codecOutFILE.value == 1 ? 'H264' : 2 ? 'H265' : '',    // Postman: Get meta by id "VideoCodecs"
            interval: this.signUpForm.controls.interval.value > 0 ? parseInt(this.signUpForm.controls.interval.value) : 300,           // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
            rate: this.signUpForm.controls.rateOutFile.value,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
            size: this.signUpForm.controls.sizeOutFile.value,
            fileType: this.signUpForm.controls.typeOutFile.value == 0 ? 'mp4' : '',                // loại file, tạm thời chưa có tác dụng, mặc định = "mp4"
            recordType: this.signUpForm.controls.restreamFILE.value,
          }
        },
        mjpeg: {
          enable: this.signUpForm.controls.checkMJPEG.value == true ? 1 : 0,
          config: {
            size: this.signUpForm.controls.sizeOutMjpeg.value,                 // Gọi api để lấy danh sách đưa lên GUI. Postman: Get meta by id "MjpegResolutions"
          },
        },
        rtsp: {
          enable: this.signUpForm.controls.checkRTSP.value == true ? 1 : 0,
          config: {
            restreamType: this.signUpForm.controls.resOutRtsp.value
          }
        },
        ws: {
          enable: this.signUpForm.controls.checkWebSocket.value == true ? 1 : 0,
          config: {
            codec: this.signUpForm.controls.codecOutWeb.value == 0 ? 'H264' : 'H265'       // Postman: Get meta by id "VideoCodecs"
          },
        }
      }
    }
    if (this.signUpForm.controls.checkHLS.value == false)
      body.output.hls = undefined;
    if (this.signUpForm.controls.checkFILE.value == false)
      body.output.file = undefined;
    if (this.signUpForm.controls.checkMJPEG.value == false)
      body.output.mjpeg = undefined;
    if (this.signUpForm.controls.checkRTSP.value == false)
      body.output.rtsp = undefined;
    if (this.signUpForm.controls.checkWebSocket.value == false)
      body.output.ws = undefined;
    if (this.signUpForm.controls.luongPhu.value == false)
      body.subChannel = undefined;
    // if (this.signUpForm.controls.checkPtz.value == false)
    //   body.ptz.enable = 0;
    // let url = this.apiService.API_HOST + this.apiService.apiLists.createCamera;
    // console.log(this.signUpForm.controls.Nhom.value);
    console.log('body:', body);
    let res: any;
    if (!this.ser.checkIfAllControlsAreValid(this.signUpForm)) {
      this.ser.showInfo("Vui lòng kiểm tra dữ liệu đã nhập !");
      this.modal = true;
      this.frm.markAsTouched();
      if (this.signUpForm.invalid) return;
    } else {
      try {
        if (this.content.data.length === 0) {
          res = await this.api.createCamera(body);
          if (res.code == 1) {
            this.ser.showSuccess('Tạo mới camera thành công!');
            // this.modal = false;
            this.dialogRef.close({ data: true })
            // this.ser.transferData('InsertCamera', 'true');
          }
          else {

            this.ser.showWarn('Tạo mới camera không thành công! ' + res.msg);
            this.modal = true;
          }
        }
        else {
          res = await this.api.updateCamera(body);
          if (res.code == 1) {
            this.ser.showSuccess('Cập nhật camera thành công!');
            // this.modal = false;
            this.dialogRef.close({ data: true })
          }
          else {
            console.log(res)
            this.ser.showWarn('Cập nhật camera không thành công!');
            this.modal = true;
          }
        }
      } catch (er) {
        console.log(er);
      }
    }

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
  onchangeCodecHLS(e) {
    //console.log(e);
  }
  onAdd() {
    // if (this.chkVaitroQuyen('org_create')) {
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
    // }
    // else
    //   this.ser.showWarn('Chưa có quyền tạo mới!');
  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      const tam = result.data;
      // setTimeout(() => {
      //  console.log(tam);
      // }, 500);
      let res = tam.address.residential == null ? '' : tam.address.residential + ', ';
      let duong = tam.address.road == null ? '' : this.convertDuong(tam.address.road) + ', ';
      let phuong = tam.address.suburb == null ? '' : this.convertPhuong(tam.address.suburb) + ', ';
      let quan = tam.address.city_district == null ? '' : this.convertQuan(tam.address.city_district) + ', ';
      let tp = tam.address.city == null ? '' : this.convertCity(tam.address.city);

      this.signUpForm.controls.vido.setValue(parseFloat(tam.lat).toFixed(6));
      this.signUpForm.controls.kinhdo.setValue(parseFloat(tam.lon).toFixed(6));
      this.signUpForm.controls.diachi.setValue(res + duong + phuong + quan + tp);
    });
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
}
