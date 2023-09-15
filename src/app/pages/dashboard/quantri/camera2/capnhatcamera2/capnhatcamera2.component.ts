import { Component, OnInit, Inject, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CLR_DIALOG_DATA, ClrDialogRef, ClrDialogService } from 'clr-dialog';
import { CapnhatCameraComponent } from '../../camera/capnhat-camera/capnhat-camera.component';
import { ApiService } from 'src/app/services/api.service';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ClrForm } from '@clr/angular';
//import { CammeraChinhComponent } from '../../camera/cammera-chinh/cammera-chinh.component';
import { HlsComponent } from '../hls/hls.component';
import { FileComponent } from '../file/file.component';
import { RtspComponent } from '../rtsp/rtsp.component';
import { WsComponent } from '../ws/ws.component';
import { XacnhanComponent } from 'src/app/utilities/modal/xacnhan/xacnhan.component';
import { RtmpComponent } from '../rtmp/rtmp.component';

@Component({
  selector: 'app-capnhatcamera2',
  templateUrl: './capnhatcamera2.component.html',
  styleUrls: ['./capnhatcamera2.component.css']
})
export class Capnhatcamera2Component implements OnInit {
  modal: boolean = true;
  content: any;
  title: string = '';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  signUpForm: FormGroup;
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
  //RestPhu: any = [];
  codecOutHLS: any = [];
  codecOutFILE: any = [];
  rateOutFile: any = [];
  sizeOutFile: any = [];
  codecOutWeb: any = [];
  // ptzDisable: boolean = false;
  fileDisable: boolean = false;
  hlsDisable: boolean = false;
  webDisable: boolean = false;
  rtspDisable: boolean = false;
  mjpegDisable: boolean = false;
  // phuDisable: boolean = false;
  @ViewChild(ClrForm) frm: ClrForm;
  loading: boolean = false;
  serviceHLS: any = [];
  service_HLS: any = [];
  serviceFile: any = [];
  serviceRtsp: any = [];
  serviceWs: any = [];
  serviceRtmp: any = [];
  toggleHLS: boolean = false;
  toggleFile: boolean = false;
  toggleRtsp: boolean = false;
  toggleWs: boolean = false;
  toggleRtmp: boolean = false;
  statusHLS: string = 'Disable';
  statusFile: string = 'Disable';
  statusRtsp: string = 'Disable';
  status_WS: string = 'Disable';
  statusRtmp: string = 'Disable';
  arrData: any = [];
  selectedRow: boolean = true;


  constructor(@Inject(CLR_DIALOG_DATA) public data, private fb: FormBuilder, private _clrDialogService: ClrDialogService,
    public dialogRef: ClrDialogRef<CapnhatCameraComponent>, private api: ApiService, private ser: ShareDataService) {
    this.content = data.content;
    this.signUpForm = this.fb.group({
      rtsp: ['', [
        Validators.required,
        Validators.maxLength(260),
      ]],
      codecInput: ['', [Validators.required]],
      // rtsp: ['', []],
      // restreamHLS: ['', []],
      // codecOutHLS: ['', []],
      // checkFILE: ['', []],
      // restreamFILE: ['', []],
      // codecOutFILE: ['', []],
      // interval: ['', [Validators.maxLength(5),]],
      // rateOutFile: ['', []],
      // sizeOutFile: ['', []],
      // typeOutFile: ['', []],
      // checkMJPEG: ['', []],
      // sizeOutMjpeg: ['', []],
      // checkRTSP: ['', []],
      // resOutRtsp: ['', []],
      // checkWebSocket: ['', []],
      // codecOutWeb: ['', []],
      // status_WS: ['', []],
      // statusRtmp:['', []],
    });
  }

  ngOnInit(): void {
    this.GetInfo();
    this.getMeta();
  }
  GetInfo() {

    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.clearControls();
    } else {
      this.arrData = this.content.data.output;
      this.title = this.content.title + ' camera';
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      setTimeout(() => {
        this.selectedCamera(this.content.data);
      }, 100);
    }
    //  this.getColorClass();
    console.log('data :', this.content.data)
  }
  onChange(service: string) {
    // console.log(this.toggleTwo, this.status)
    switch (service) {
      case 'hls':
        this.toggleHLS = !this.toggleHLS;
        this.statusHLS = this.toggleHLS == true ? 'Enable' : 'Disable';
        if (!this.toggleHLS) {
          this.serviceHLS = [];
        }
        break;
      case 'File':
        this.toggleFile = !this.toggleFile;
        this.statusFile = this.toggleFile == true ? 'Enable' : 'Disable';
        if (!this.toggleFile) {
          this.serviceFile = [];
        }
        break;
      case 'Rtsp':
        this.toggleRtsp = !this.toggleRtsp;
        this.statusRtsp = this.toggleRtsp == true ? 'Enable' : 'Disable';
        if (!this.toggleRtsp) {
          this.serviceRtsp = [];
        }
        break;
      case 'Ws':
        this.toggleWs = !this.toggleWs;
        this.status_WS = this.toggleWs == true ? 'Enable' : 'Disable';
        if (!this.toggleWs) {
          this.serviceWs = [];
        }
        break;
      case 'Rtmp':
        this.toggleRtmp = !this.toggleRtmp;
        this.statusRtmp = this.toggleRtmp == true ? 'Enable' : 'Disable';
        if (!this.toggleRtmp) {
          this.serviceRtmp = [];
        }
        break;
    }

  }
  async getMeta() {
    try {
      const res = await this.api.getAllMeta();
      this.meta = res.data;
      let tam = [];
      let s: any = [];
      this.VideoCodecs = [];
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
        //  this.tamCodecOutPhu.push({ id: i + 1, value: tam[0][i] });
      }
      this.restreamHLS = this.VideoOutputTypes[0];
      this.restreamFILE = this.VideoOutputTypes[0];
      //  this.RestPhu = this.VideoOutputTypes[0];
      // this.codecOutWeb = this.VideoOutputTypes[0];

      this.rateOutFile = this.RecordingFPSs[0];
      this.sizeOutFile = this.RecordingResolutions[0];
      //   this.sizeOutMjpeg = this.MjpegResolutions[0];
      this.resOutRtsp = this.RtspRestreamTypes[0];
      //console.log('size ', this.sizeOutFile);
    }
    catch (err) {
      console.log(err);
    };

  }
  selectedCamera(d: any) {
    this.clearControls();
    this.service_HLS = [];
    console.log('d_hls', d);
    this.signUpForm.controls.rtsp.setValue(d.rtsp);
    this.signUpForm.controls.codecInput.setValue(d.codec == 'H264' ? 0 : 1);
    //  console.log(d.input.codec);
    if (d.output !== undefined) {
      d.output.forEach((l, idx) => {
        const key = Object.keys(l);
        switch (key[0]) {
          case 'hls':
            if (l.hls.enable == 1) {
              this.toggleHLS = true;
              this.statusHLS = 'Enalbe';
              this.serviceHLS.push({
                index: this.serviceHLS.length,
                profileID: d.profileID,
                enable: l.hls.enable,
                outputID: l.hls.outputID,
                outputNum: l.hls.outputNum,
                codec: l.hls.config.codec,
                link: l.hls.link
              });
              // this.serviceHLS.forEach(k => {
              //   this.service_HLS.push(k);
              // })
            }

            //this.service_HLS = this.serviceHLS
            break;
          case 'file':
            if (l.file.enable == 1) {
              // this.fileDisable = true;
              this.toggleFile = true;
              this.statusFile = 'Enalbe';
              this.serviceFile.push({
                index: this.serviceFile.length,
                profileID: d.profileID,
                enable: 1,
                outputID: l.file.outputID,
                outputNum: l.file.outputNum,
                codec: l.file.config.codec,
                interval: l.file.config.interval,
                rate: this.rateOutFile.find(y => y.id == l.file.config.rate).value,// tam.config.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
                size: this.sizeOutFile.find(x => x.id == l.file.config.size).value,// tam.config.size,
                type: l.file.config.type,
                link: l.file.link
              });
            }

            break;
          case 'rtsp':
            if (l.rtsp.enable == 1) {
              // this.rtspDisable = true;
              this.toggleRtsp = true;
              this.statusRtsp = 'Enalbe';
              this.serviceRtsp.push({
                index: this.serviceRtsp.length,
                profileID: d.profileID,
                enable: l.rtsp.enable,
                outputID: l.rtsp.outputID,
                outputNum: l.rtsp.outputNum,
                size: this.sizeOutFile.find(x => x.id == l.rtsp.config.size).value, //l.rtsp.config.size, //rtspConfig.find(o => o.name === this.splitString(l.rtsp.config.restream_type, 2)).type,
                codec: l.rtsp.config.codec,//this.splitString(l.rtsp.config.restream_type, 1),
                link: l.rtsp.link
              });
            }
            break;
          case 'ws':
            if (l.ws.enable == 1) {
              // this.webDisable = true;
              this.toggleWs = true;
              this.status_WS = 'Enalbe';
              this.serviceWs.push({
                index: this.serviceWs.length,
                profileID: d.profileID,
                enable: l.ws.enable,
                outputID: l.ws.outputID,
                outputNum: l.ws.outputNum,
                codec: l.ws.config.codec,
                size: this.sizeOutFile.find(x => x.id == l.ws.config.size).value,//l.ws.config.size, //rtspConfig.find(o => o.name === this.splitString(l.ws.config.restream_type, 2)).type,
                link: l.ws.link
              });
            }
            break;
          case 'rtmp':
            if (l.rtmp.enable == 1) {
              // this.webDisable = true;
              this.toggleRtmp = true;
              this.statusRtmp = 'Enalbe';
              this.serviceRtmp.push({
                index: this.serviceRtmp.length,
                profileID: d.profileID,
                enable: l.rtmp.enable,
                outputID: l.rtmp.outputID,
                outputNum: l.rtmp.outputNum,
                codec: l.rtmp.config.codec,
                size: this.sizeOutFile.find(x => x.id == l.rtmp.config.size).value,//l.ws.config.size, //rtspConfig.find(o => o.name === this.splitString(l.ws.config.restream_type, 2)).type,
                link: l.rtmp.link
              });
            }
            break;
        }
      })
      console.log('d', this.serviceHLS);
    }

  }
  async submit() {
    let res = {};
    // console.log('tamHLS ', this.content.data.profileID);
    let body: any = {}
    let nu = this.content.data.note?.num;
    // if (this.content.data.profileID == undefined) {
    // console.log('nu', nu)
    body = {
      input: [{
        rtsp: this.signUpForm.controls.rtsp.value,
        codec: this.signUpForm.controls.codecInput.value == 0 ? 'H264' : 'H265',
        note: {
          num: nu == undefined ? undefined : nu
        },
        profileID: this.content.data.profileID,
        output: []
      }]
    }

    if (this.serviceHLS.length > 0) {
      this.serviceHLS.forEach(d => {
        body.input[0].output.push(this.convertFormatToInsert(d, 'hls', this.content.data));
      })
      if (this.content.data.length > 0) {
        let h = this.serviceHLS.filter(v => v.outputID !== undefined);
        console.log('h', h);
        res = this.getItemDelete(h, 'hls')
        if (Object.keys(res).length !== 0) {
          console.log("No properties");
          body.input[0].output.push(this.convertFormatToInsert(res, 'hls', this.content.data));
        }
      }
    }

    // else
    //   body.input[0].output.push({ hls: { enable: 0 } });
    if (this.serviceFile.length > 0) {
      this.serviceFile.forEach(d => {
        body.input[0].output.push(this.convertFormatToInsert(d, 'file', this.content.data));
      })
      if (this.content.data.length > 0) {
        let k = this.serviceFile.filter(v => v.outputID !== undefined);
        console.log('h', k);
        let resfile = this.getItemDelete(k, 'file')
        if (Object.keys(resfile).length !== 0) {
          console.log("No properties");
          body.input[0].output.push(this.convertFormatToInsert(resfile, 'file', this.content.data));
        }
      }
    }
    // else
    //   body.input[0].output.push({ file: { enable: 0 } });
    if (this.serviceRtsp.length > 0) {
      this.serviceRtsp.forEach(d => {
        body.input[0].output.push(this.convertFormatToInsert(d, 'rtsp', this.content.data));
      })
    }
    // else
    //   body.input[0].output.push({ rtsp: { enable: 0 } });
    if (this.serviceWs.length > 0) {
      this.serviceWs.forEach(d => {
        body.input[0].output.push(this.convertFormatToInsert(d, 'ws', this.content.data));
      })
    }
    if (this.serviceRtmp.length > 0) {
      this.serviceRtmp.forEach(d => {
        body.input[0].output.push(this.convertFormatToInsert(d, 'rtmp', this.content.data));
      })
    }
    // else
    //   body.input[0].output.push({ ws: { enable: 0 } });
    // }

    console.log('body:', body);

    //  let res: any;
    if (!this.ser.checkIfAllControlsAreValid(this.signUpForm)) {
      this.ser.showInfo("Vui lòng kiểm tra dữ liệu đã nhập !");
      this.modal = true;
      this.frm.markAsTouched();
      if (this.signUpForm.invalid) return;
    } else {
      this.dialogRef.close({ data: body });
      this.modal = false;
    }

  }
  getColorClass() {

  }
  onCapquyen() { }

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
      // this.signUpForm.controls.typeOutFile.setValue(0);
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
  // checkMJPEG() {
  //   if (this.signUpForm.controls.checkMJPEG.value == true) {
  //     this.mjpegDisable = true;
  //     // this.enablePtz = 1;
  //   }
  //   else {
  //     this.mjpegDisable = false;
  //     this.clearmjpeg();
  //   }
  // }
  clearControls() {


    this.clearrtsp();
    // this.signUpForm.controls.checkWebSocket.setValue(false);
    this.clearWeb();

  }
  clearWeb() {
    // this.signUpForm.controls.codecOutWeb.setValue("")
  }
  clearrtsp() {
    // this.signUpForm.controls.resOutRtsp.setValue("")
  }
  clearPhu() {
    // this.signUpForm.controls.rtspPhu.setValue("");
    // this.signUpForm.controls.codecPhu.setValue("");
    // this.signUpForm.controls.serverPhu.setValue("");
    // this.signUpForm.controls.RestPhu.setValue("");
    // this.signUpForm.controls.codec_Phu.setValue("");
    // this.OptionsCodecOutPhu = [];
  }
  clearHls() {
    // this.signUpForm.controls.restreamHLS.setValue("");
    // this.signUpForm.controls.codecOutHLS.setValue("")
    // //  this.OptionsCodecOutHls = [];
  }
  clearFile() {
    // this.signUpForm.controls.restreamFILE.setValue("");
    // this.signUpForm.controls.rateOutFile.setValue("");
    // this.signUpForm.controls.sizeOutFile.setValue("");
    // this.signUpForm.controls.codecOutFILE.setValue("");
    // this.OptionsCodecOutFile = [];
  }
  clearPtz() {
    // this.signUpForm.controls.addressPtz.setValue("");
    // this.signUpForm.controls.portPtz.setValue("");
    // this.signUpForm.controls.userPtz.setValue("");
    // this.signUpForm.controls.passPtz.setValue("");
  }

  onAdd(comp: any) {
    let tam = {
      title: 'Thêm mới',
      data: [],
      // prCode: this.pCode,
      btn_title: 'Lưu',
      shape: 'inbox',
      shapeTitle: 'plus-circle',
      stream: this.signUpForm.controls.rtsp.value.substring(0, 4)
    }
    this.openDialog(this.convertToComponent(comp), tam);
    // }
    // else
    //   this.ser.showWarn('Chưa có quyền tạo mới!');
  }
  onEdit(item: any, comp: any) {
    let tam = {
      title: 'Cập nhật',
      data: item,
      // prCode: this.pCode,
      btn_title: 'Lưu',
      shape: 'inbox',
      shapeTitle: 'update',
      stream: this.signUpForm.controls.rtsp.value.substring(0, 4)
    }
    //  setTimeout(() => {
    this.openDialog(this.convertToComponent(comp), tam);
    // }, 500);

  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      const tam = result.data;
      console.log('kqHls', s.data);
      switch (t) {
        case HlsComponent:
          if (s.title == 'Thêm mới')
            this.serviceHLS.push({
              index: this.serviceHLS.length,
              enable: 1,
              outputID: tam.outputID,
              outputNum: this.serviceHLS.length,
              codec: tam.config.codec,
              link: tam.link
            });
          else {
            this.serviceHLS.forEach(d => {
              if (d.outputID == s.data.outputID && d.outputNum == s.data.outputNum) {
                console.log(d);
                d.codec = tam.config.codec;
              }
              // }
            })
          }
          break;
        case FileComponent:
          // console.log('kqFile', tam)
          if (s.title == 'Thêm mới')
            this.serviceFile.push({
              index: this.serviceFile.length,
              enable: 1,
              outputID: tam.outputID,
              outputNum: tam.outputNum,
              codec: tam.config.codec,
              interval: tam.config.interval,           // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
              rate: this.rateOutFile.find(y => y.id == tam.config.rate).value,// tam.config.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
              size: this.sizeOutFile.find(x => x.id == tam.config.size).value,// tam.config.size,
              type: tam.config.type,
              //  link: tam.link
            });
          else {
            this.serviceFile.forEach(d => {
              // if()
              if (d.index == s.data.index) {
                setTimeout(() => {
                  d.codec = tam.config.codec;
                  d.interval = tam.config.interval;          // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
                  d.rate = this.rateOutFile.find(y => y.id == tam.config.rate).value,// tam.config.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
                    d.size = this.sizeOutFile.find(x => x.id == tam.config.size).value,// tam.config.size,
                    d.type = tam.config.type;
                }, 300);
              }
            })
          }
          break;
        case RtspComponent:
          //  console.log('kqRtsp', tam);
          // tam.forEach(d => {
          if (s.title == 'Thêm mới')
            this.serviceRtsp.push({
              enable: 1,
              index: this.serviceRtsp.length,
              outputID: tam.outputID,
              outputNum: tam.outputNum,
              size: this.sizeOutFile.find(x => x.id == tam.config.size).value,//tam.config.size,
              codec: tam.config.codec
            });
          else {
            this.serviceRtsp.forEach(d => {
              if (d.index == s.data.index) {
                d.size = this.sizeOutFile.find(x => x.id == tam.config.size).value,//tam.config.size;
                  d.codec = tam.config.codec
              }
            })
          }
          break;
        case WsComponent:
          if (s.title == 'Thêm mới')
            this.serviceWs.push({
              enable: 1,
              index: this.serviceWs.length,
              outputID: tam.outputID,
              outputNum: tam.outputNum,
              codec: tam.config.codec,
              size: this.sizeOutFile.find(x => x.id == tam.config.size).value,//tam.config.size
            });
          else {
            this.serviceWs.forEach(d => {
              //   console.log(d, s.data.restream)
              if (d.index == s.data.index) {
                d.codec = tam.config.codec;
                d.size = this.sizeOutFile.find(x => x.id == tam.config.size).value//tam.config.size;
              }
            })
          }
          break;
        case RtmpComponent:
          if (s.title == 'Thêm mới')
            this.serviceRtmp.push({
              enable: 1,
              index: this.serviceWs.length,
              outputID: tam.outputID,
              outputNum: tam.outputNum,
              codec: tam.config.codec,
              size: this.sizeOutFile.find(x => x.id == tam.config.size).value,//tam.config.size
            });
          else {
            this.serviceRtmp.forEach(d => {
              //   console.log(d, s.data.restream)
              if (d.index == s.data.index) {
                d.codec = tam.config.codec;
                d.size = this.sizeOutFile.find(x => x.id == tam.config.size).value//tam.config.size;
              }
            })
          }
          break;
        case XacnhanComponent:
          if (tam)
            switch (s.service) {
              case 'hls':
                let indexhls = s.data.index;
                if (indexhls > -1) { // only splice array when item is found
                  this.serviceHLS.splice(indexhls, 1);
                  // 2nd parameter means remove one item only
                }

                break;
              case 'file':
                let indexfile = s.data.index;
                if (indexfile > -1) { // only splice array when item is found
                  this.serviceFile.splice(indexfile, 1); // 2nd parameter means remove one item only
                }
                break;
              case 'rtsp':
                let indexrtsp = s.data.index;
                if (indexrtsp > -1) { // only splice array when item is found
                  this.serviceRtsp.splice(indexrtsp, 1); // 2nd parameter means remove one item only
                }
                break;
              case 'ws':
                let indexws = s.data.index;
                if (indexws > -1) { // only splice array when item is found
                  this.serviceWs.splice(indexws, 1); // 2nd parameter means remove one item only
                }
                break;
              case 'ws':
                let indexrtmp = s.data.index;
                if (indexrtmp > -1) { // only splice array when item is found
                  this.serviceRtmp.splice(indexrtmp, 1); // 2nd parameter means remove one item only
                }
                break;
            }
          break
      }

    });
  }
  convertToComponent(com: string) {
    switch (com) {
      case 'hls':
        return HlsComponent;
      case 'file':
        return FileComponent;
      case 'rtsp':
        return RtspComponent;
      case 'ws':
        return WsComponent;
      case 'rtmp':
        return RtmpComponent;
    }
  }
  onDelete(e, comp: any) {
    // if (this.chkVaitroQuyen('cam_delete')) {
    let tam = {
      data: e,
      service: comp
    };
    //  console.log(tam)
    this.openDialog(XacnhanComponent, tam);
  }
  convertFormatToInsert(arrService: any, strName: string, data: any) {
    console.log('d ', arrService, data)
    //   let tams = 
    let tam: any = [];
    switch (strName) {
      case 'hls':
        tam = {
          hls:
          {
            enable: arrService.enable,
            outputID: arrService.outputID,
            outputNum: arrService.outputNum,
            config: {
              codec: arrService.codec,
            },
            link: arrService.link
          }
        }
        return tam
      case 'file':
        // if (loai != undefined) {
        tam = {
          file: {
            enable: arrService.enable,
            outputID: arrService.outputID,
            outputNum: arrService.outputNum,
            config: {
              codec: arrService.codec,
              interval: arrService.interval,           // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
              rate: this.rateOutFile.find(x => x.value == arrService.rate).id,//arrService.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
              size: this.sizeOutFile.find(y => y.value == arrService.size).id,// arrService.size,
              type: arrService.type,
            },
          }
        }

        return tam
      case 'rtsp':
        // if (loai != undefined) {
        tam = {
          rtsp: {
            enable: arrService.enable,
            outputID: arrService.outputID,
            outputNum: arrService.outputNum,
            config: {
              size: this.sizeOutFile.find(y => y.value == arrService.size).id,//arrService.size,
              codec: arrService.codec
            },
            link: arrService.link
          }
        }

        return tam
      case 'ws':
        tam = {
          ws: {
            enable: arrService.enable,
            outputID: arrService.outputID,
            outputNum: arrService.outputNum,
            config: {
              codec: arrService.codec,
              size: this.sizeOutFile.find(y => y.value == arrService.size).id,//arrService.size,
            },
            link: arrService.link
          }
        }
        return tam
      case 'rtmp':
        tam = {
          rtmp: {
            enable: arrService.enable,
            outputID: arrService.outputID,
            outputNum: arrService.outputNum,
            config: {
              codec: arrService.codec,
              size: this.sizeOutFile.find(y => y.value == arrService.size).id,//arrService.size,
            },
            link: arrService.link
          }
        }
        return tam
    }

  }
  splitString(str: string, n: number) {
    //let tam = [3];
    return str.split("_")[n];
  }
  getItemDelete(h: any, dichvu: string) {
    // let res = [];
    let tam = {};
    // if (this.content.data.length > 0) {
    for (let i = 0; i < this.content.data.output.length; ++i) {
      const key = Object.keys(this.content.data.output[i]);

      let output = this.content.data.output[i][`${key[0]}`];
      let check = false;
      for (let x = 0; x < h.length; ++x) {
        if (h[x].outputID != output.outputID) {
          check = true; break;
        }
      }
      if (check) {
        switch (dichvu) {
          case 'hls':
            tam = {
              codec: output.config.codec,
              enable: 0,
              link: output.link,
              outputID: output.outputID,
              outputNum: output.outputNum,
              profileID: this.content.data.profileID
            }
            break;
          case 'file':
            // if (loai != undefined) {
            tam = {
              file: {
                enable: 0,
                outputID: output.outputID,
                outputNum: output.outputNum,
                // config: {
                codec: output.config.codec,
                interval: output.config.interval,           // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
                rate: output.config.rate,//output.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
                size: output.config.size,// output.size,
                type: output.config.type,
                profileID: this.content.data.profileID
                // },
              }
            }
            break;
          //return tam
          case 'rtsp':
            // if (loai != undefined) {
            tam = {
              rtsp: {
                enable: 0,
                outputID: output.outputID,
                outputNum: output.outputNum,

                size: output.config.size,//output.size,
                codec: output.config.codec,
                // },
                link: output.link,
                profileID: this.content.data.profileID
              }
            }
            break;
          //  return tam
          case 'ws':
            tam = {
              ws: {
                enable: 0,
                outputID: output.outputID,
                outputNum: output.outputNum,
                // config: {
                codec: output.config.codec,
                size: output.config.size,//output.size,
                // },
                link: output.link,
                profileID: this.content.data.profileID
              }
            }
            break;
          case 'rtmp':
            tam = {
              rtmp: {
                enable: 0,
                outputID: output.outputID,
                outputNum: output.outputNum,
                // config: {
                codec: output.config.codec,
                size: output.config.size,//output.size,
                // },
                link: output.link,
                profileID: this.content.data.profileID
              }
            }
            break;
        }
        // output.enable =0;
        //  res.push(tam);
      }
    }
    // }
    return tam;
  }
}
