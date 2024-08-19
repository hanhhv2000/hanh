import { Component, OnInit, Inject, ViewChild, ViewChildren, ElementRef, QueryList, Renderer2 } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CLR_DIALOG_DATA, ClrDialogRef, ClrDialogService } from 'clr-dialog';
import { CapnhatCameraComponent } from '../../camera/capnhat-camera/capnhat-camera.component';
import { ApiService } from 'src/app/services/api.service';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ClrForm } from '@clr/angular';
import { HlsComponent } from '../hls/hls.component';
import { FileComponent } from '../file/file.component';
import { RtspComponent } from '../rtsp/rtsp.component';
import { WsComponent } from '../ws/ws.component';
import { XacnhanComponent } from 'src/app/utilities/modal/xacnhan/xacnhan.component';
import { RtmpComponent } from '../rtmp/rtmp.component';
import { TimerComponent } from '../timer/timer.component';
import * as _ from 'lodash';

@Component({
  selector: 'app-capnhatcamera2',
  templateUrl: './capnhatcamera2.component.html',
  styleUrls: ['./capnhatcamera2.component.css']
})
export class Capnhatcamera2Component implements OnInit {
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  @ViewChildren('clrVerticalNav1', { read: ElementRef }) verticalNavChildren1!: QueryList<ElementRef>;
  @ViewChildren('clrVerticalNav2', { read: ElementRef }) verticalNavChildren2!: QueryList<ElementRef>;
  @ViewChildren('clrVerticalNav3', { read: ElementRef }) verticalNavChildren3!: QueryList<ElementRef>;
  @ViewChildren('clrVerticalNav4', { read: ElementRef }) verticalNavChildren4!: QueryList<ElementRef>;
  @ViewChild(ClrForm, { static: false }) clrForm: ClrForm;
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
  RtspRestreamTypes: any = [];
  VideoCodecs: any = [];
  bands: any = [];
  OptionsType: any = [{ id: 0, value: 'mp4' }];
  restreamHLS: any = [];
  restreamFILE: any = [];
  codecOutHLS: any = [];
  codecOutFILE: any = [];
  rateOutFile: any = [];
  sizeOutFile: any = [];
  codecOutWeb: any = [];
  fileDisable: boolean = false;
  hlsDisable: boolean = false;
  webDisable: boolean = false;
  rtspDisable: boolean = false;
  mjpegDisable: boolean = false;
  loading: boolean = false;
  serviceHLS: any = [];
  service_HLS: any = [];
  serviceFile: any = [];
  serviceTimer: any = [];
  serviceRtsp: any = [];
  serviceWs: any = [];
  serviceRtmp: any = [];
  toggleHLS: boolean = false;
  toggleFile: boolean = false;
  toggleTimer: boolean = false;
  toggleRtsp: boolean = false;
  toggleWs: boolean = false;
  toggleRtmp: boolean = false;
  statusHLS: string = 'Disable';
  statusFile: string = 'Disable';
  statusTimer: string = 'Disable';
  statusRtsp: string = 'Disable';
  status_WS: string = 'Disable';
  statusRtmp: string = 'Disable';
  arrData: any = [];
  lstJob: any = [];
  selectedRow: boolean = true;
  constructor(@Inject(CLR_DIALOG_DATA) public data, private fb: FormBuilder, private _clrDialogService: ClrDialogService,
    public dialogRef: ClrDialogRef<CapnhatCameraComponent>, private api: ApiService,
    private ser: ShareDataService, private elementRef: ElementRef, private renderer: Renderer2) {
    this.content = data.content;
    console.log('capnhat2  this.content',  this.content);
    this.signUpForm = this.fb.group({
      rtsp: ['', [
        Validators.required,
        Validators.maxLength(260),
      ]],
      codecInput: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.getMeta().then(t => {
      this.GetInfo();
    });
  }
  GetInfo() {
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // this.clearControls();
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

  }
  onChange(service: string) {
    switch (service) {
      case 'hls':
        this.toggleHLS = !this.toggleHLS;
        this.statusHLS = this.toggleHLS == true ? 'Enable' : 'Disable';
        if (!this.toggleHLS) {
          this.serviceHLS = [];
        } else

          setTimeout(() => {
            this.getElement(this.verticalNavChildren.first.nativeElement);
          }, 300);

        break;
      case 'File':
        this.toggleFile = !this.toggleFile;
        this.statusFile = this.toggleFile == true ? 'Enable' : 'Disable';
        if (!this.toggleFile) {
          this.serviceFile = [];
        } else

          setTimeout(() => {
            this.getElement(this.verticalNavChildren1.first.nativeElement);
          }, 300);

        break;
      case 'Timer':
        this.toggleTimer = !this.toggleTimer;
        this.statusTimer = this.toggleTimer == true ? 'Enable' : 'Disable';
        if (!this.toggleTimer) {
          this.serviceTimer = [];
        } else

          setTimeout(() => {
            this.getElement(this.verticalNavChildren1.first.nativeElement);
          }, 300);

        break;
      case 'Rtsp':
        this.toggleRtsp = !this.toggleRtsp;
        this.statusRtsp = this.toggleRtsp == true ? 'Enable' : 'Disable';
        if (!this.toggleRtsp) {
          this.serviceRtsp = [];
        } else
          setTimeout(() => {
            this.getElement(this.verticalNavChildren2.first.nativeElement);
          }, 300);

        break;
      case 'Ws':
        this.toggleWs = !this.toggleWs;
        this.status_WS = this.toggleWs == true ? 'Enable' : 'Disable';
        if (!this.toggleWs) {
          this.serviceWs = [];
        } else
          setTimeout(() => {
            this.getElement(this.verticalNavChildren3.first.nativeElement);
          }, 300);
        break;
      case 'Rtmp':
        this.toggleRtmp = !this.toggleRtmp;
        this.statusRtmp = this.toggleRtmp == true ? 'Enable' : 'Disable';
        if (!this.toggleRtmp) {
          this.serviceRtmp = [];
        } else
          setTimeout(() => {
            this.getElement(this.verticalNavChildren.first.nativeElement);
          }, 300);

        break;
    }
  }
  async getMeta() {
    try {
      const res = await this.api.getAllMeta();
      this.lstJob = await this.api.getListJob();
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
      }
      this.restreamHLS = this.VideoOutputTypes[0];
      this.restreamFILE = this.VideoOutputTypes[0];
      this.rateOutFile = this.RecordingFPSs[0];
      this.sizeOutFile = this.RecordingResolutions[0];
    }
    catch (err) {
      console.log(err);
    };

  }
  selectedCamera(d: any) {
    this.service_HLS = [];
    this.signUpForm.controls.rtsp.setValue(d.rtsp);
    this.signUpForm.controls.codecInput.setValue(d.codec == 'H264' ? 0 : 1);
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
                link: l.hls.link,
                isAdaptiveHLS: l.hls.config.isAdaptiveHLS
              });
            }
            break;
          case 'file':
            if (l.file.enable == 1) {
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
                link: l.file.link,
                isMotion: l.file.config.isMotion
              });
            }
            break;
          case 'timer':
            if (l.timer.enable == 1) {
           
              this.toggleTimer = true;
              this.statusTimer = 'Enalbe';
              this.serviceTimer.push({
                index: this.serviceTimer.length,
                profileID: d.profileID,
                enable: 1,
                status: 'alo',
                outputID: l.timer.outputID,
                outputNum: l.timer.outputNum,
                codec: l.timer.config.codec,
                interval: l.timer.config.interval,
                rate: this.rateOutFile.find(y => y.id == l.timer.config.rate).value,// tam.config.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
                size: this.sizeOutFile.find(x => x.id == l.timer.config.size).value,// tam.config.size,
                type: l.timer.config.type,
                link: l.timer.link,
                timeStartFile: l.timer.config.timeStartFile ?? '',
                timeEndFile: l.timer.config.timeEndFile ?? '',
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
    }

  }
  async submit() {
    let res = {};
    let body: any = {}
    let nu = this.content.data.note?.num;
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
        res = this.getItemDelete(h, 'hls');
        if (Object.keys(res).length !== 0) {
          body.input[0].output.push(this.convertFormatToInsert(res, 'hls', this.content.data));
        }
      }
    }
    if (this.serviceFile.length > 0) {
      this.serviceFile.forEach(d => {
        body.input[0].output.push(this.convertFormatToInsert(d, 'file', this.content.data));
      })
      if (this.content.data.length > 0) {
        let k = this.serviceFile.filter(v => v.outputID !== undefined);
        let resfile = this.getItemDelete(k, 'file')
        if (Object.keys(resfile).length !== 0) {
          body.input[0].output.push(this.convertFormatToInsert(resfile, 'file', this.content.data));
        }
      }
    }

    if (this.serviceTimer.length > 0) {
      console.log('capnhat2 this.serviceTimer', this.serviceTimer);
      this.serviceTimer.forEach(d => {
        body.input[0].output.push(this.convertFormatToInsert(d, 'timer', this.content.data));
      })
      if (this.content.data.length > 0) {
        let k = this.serviceTimer.filter(v => v.outputID !== undefined);
        let resfile = this.getItemDelete(k, 'timer')
        if (Object.keys(resfile).length !== 0) {
          body.input[0].output.push(this.convertFormatToInsert(resfile, 'timer', this.content.data));
        }
      }
    }
    if (this.serviceRtsp.length > 0) {
      this.serviceRtsp.forEach(d => {
        body.input[0].output.push(this.convertFormatToInsert(d, 'rtsp', this.content.data));
      })
    }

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

    // let objBody = this.content.data;
    // if (objBody.hasOwnProperty('cameraId'))
    //   delete objBody['cameraId'];

    // let newObj = JSON.stringify(this.sortObject(body.input[0]));
    // let oldObj = JSON.stringify(this.sortObject(objBody));
    // console.log(objBody, body.input[0]);
    // console.log('so++++', _.isEqual(oldObj, newObj));

    const tamOutput = body.input[0].output.length > 0 ? true : false;
    const controls = this.signUpForm.controls;
    this.clrForm.markAsTouched();
    if (this.signUpForm.invalid || !tamOutput) {
      Object.keys(controls).forEach((controlName) =>
        controls[controlName].markAsTouched()
      );
      this.ser.showInfo("Kiểm tra dữ liệu nhập, thông tin đầu vào, ra!");
      return false;
    } else {
      // if (newObj === oldObj) {
      //   this.ser.showInfo('Dữ liệu nhập không thay đổi');
      //   this.modal = true;
      //   return false;
      // } else {
      this.dialogRef.close({ data: body });
      this.modal = false;
      // }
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
      // this.clearHls();
    }
  }
  checkFILE() {
    if (this.signUpForm.controls.checkFILE.value == true) {
      this.fileDisable = true;
      // this.signUpForm.controls.typeOutFile.setValue(0);
    }
    else {
      this.fileDisable = false;
      // this.clearFile();
    }
  }
  checkWebSocket() {
    if (this.signUpForm.controls.checkWebSocket.value == true) {
      this.webDisable = true;
    }
    else {
      this.webDisable = false;
      // this.clearWeb();
    }
  }
  checkRTSP() {
    if (this.signUpForm.controls.checkRTSP.value == true) {
      this.rtspDisable = true;
      // this.enablePtz = 1;
    }
    else {
      this.rtspDisable = false;
      // this.clearrtsp();
    }
  }

  onAdd(comp: any) {
    let tam = {
      title: 'Thêm mới',
      data: [],
      // prCode: this.pCode,
      btn_title: 'Lưu',
      shape: 'check',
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
      btn_title: 'Lưu',
      shape: 'check',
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
      console.log('capnhat2 ', result);
      const tam = result.data;
      // console.log('result==', result);
      if (tam) {
        switch (t) {
          case HlsComponent:
            if (s.title == 'Thêm mới')
              this.serviceHLS.push({
                index: this.serviceHLS.length,
                enable: 1,
                outputID: tam.outputID,
                outputNum: this.serviceHLS.length,
                codec: tam.codec,
                link: tam.link,
                isAdaptiveHLS: tam.isAdaptiveHLS
              });
            else {
              this.serviceHLS.forEach(d => {
                if (d.outputID == s.data.outputID && d.outputNum == s.data.outputNum) {
                  d.codec = tam.codec;
                  d.isAdaptiveHLS = tam.isAdaptiveHLS
                }
              })
            }
            this.getElement(this.verticalNavChildren.first.nativeElement);
            break;
          case FileComponent:
            if (s.title == 'Thêm mới') {
              let sFile = {
                index: this.serviceFile.length,
                enable: 1,
                outputID: tam.outputID,
                outputNum: tam.outputNum,
                codec: tam.config.codec,
                interval: tam.config.interval,           // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
                rate: this.rateOutFile.find(y => y.id == tam.config.rate).value,// tam.config.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
                size: this.sizeOutFile.find(x => x.id == tam.config.size).value,// tam.config.size,
                type: tam.config.type,
                isMotion: tam.config.isMotion
              };
              if (!tam.config.isMotion)
                delete sFile.isMotion
              this.serviceFile.push(sFile);
            }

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
                    if (tam.config.isMotion)
                      d.isMotion = tam.config.isMotion
                    else {
                      if (d.isMotion)
                        delete d.isMotion;
                    }
                  }, 300);
                }
              })
            }
            this.getElement(this.verticalNavChildren1.first.nativeElement);
            break;

            case TimerComponent:
              if (s.title == 'Thêm mới')
                this.serviceTimer.push({
                  index: this.serviceTimer.length,
                  enable: 1,
                  outputID: tam.outputID,
                  outputNum: tam.outputNum,
                  codec: tam.config.codec,
                  interval: tam.config.interval,           // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
                  rate: this.rateOutFile.find(y => y.id == tam.config.rate).value,// tam.config.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
                  size: this.sizeOutFile.find(x => x.id == tam.config.size).value,// tam.config.size,
                  type: tam.config.type,
                  timeStartFile: tam.config.timeStartFile  ?? '',
                  timeEndFile: tam.config.timeEndFile  ?? '',
                });
                console.log('capnhat2 this.serviceRtsp', this.serviceRtsp);
                if (this.serviceRtsp.length == 0) {
                  this.serviceRtsp.push({
                    "enable": 1,
                    "index": 0,
                    "size": "Copy",
                    "codec": "H264"
                  })
                }
              else {
                this.serviceTimer.forEach(d => {
                  // if()
                  if (d.index == s.data.index) {
                    setTimeout(() => {
                      d.codec = tam.config.codec;
                      d.interval = tam.config.interval;          // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
                      d.rate = this.rateOutFile.find(y => y.id == tam.config.rate).value,// tam.config.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
                        d.size = this.sizeOutFile.find(x => x.id == tam.config.size).value,// tam.config.size,
                        d.type = tam.config.type;
                      d.timeStartFile = tam.config.timeStartFile ?? '';
                      d.timeEndFile = tam.config.timeEndFile  ?? '';
                    }, 300);
                  }
                })
                console.log('capnhat2 this.serviceRtsp', this.serviceRtsp);
                if (this.serviceRtsp.length == 0) {
                  this.serviceRtsp.push({
                    "enable": 1,
                    "index": 0,
                    "size": "Copy",
                    "codec": "H264"
                  })
                }
              }
              this.getElement(this.verticalNavChildren1.first.nativeElement);
              break;  
          case RtspComponent:
            if (s.title == 'Thêm mới')
              {
                this.serviceRtsp.push({
                  enable: 1,
                  index: this.serviceRtsp.length,
                  outputID: tam.outputID,
                  outputNum: tam.outputNum,
                  size: this.sizeOutFile.find(x => x.id == tam.config.size).value,//tam.config.size,
                  codec: tam.config.codec
                });
                console.log('capnhat2 this.serviceRtsp',this.serviceRtsp);
              }
              
            else {
              this.serviceRtsp.forEach(d => {
                if (d.index == s.data.index) {
                  d.size = this.sizeOutFile.find(x => x.id == tam.config.size).value,//tam.config.size;
                    d.codec = tam.config.codec
                }
              })
            }
            this.getElement(this.verticalNavChildren2.first.nativeElement);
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
                if (d.index == s.data.index) {
                  d.codec = tam.config.codec;
                  d.size = this.sizeOutFile.find(x => x.id == tam.config.size).value//tam.config.size;
                }
              })
            }
            this.getElement(this.verticalNavChildren3.first.nativeElement);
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
                if (d.index == s.data.index) {
                  d.codec = tam.config.codec;
                  d.size = this.sizeOutFile.find(x => x.id == tam.config.size).value//tam.config.size;
                }
              })
            }
            this.getElement(this.verticalNavChildren4.first.nativeElement);
            break;
          case XacnhanComponent:
            if (tam)
              switch (s.service) {
                case 'hls':
                  let indexhls = s.data.index;
                  if (indexhls > -1) { // only splice array when item is found
                    this.serviceHLS.splice(indexhls, 1);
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
                case 'rtmp':
                  let indexrtmp = s.data.index;
                  if (indexrtmp > -1) { // only splice array when item is found
                    this.serviceRtmp.splice(indexrtmp, 1); // 2nd parameter means remove one item only
                  }
                  break;
              }
            break
        }
      }
    });
  }
  convertToComponent(com: string) {
    switch (com) {
      case 'hls':
        return HlsComponent;
      case 'file':
        return FileComponent;
      case 'timer':
        return TimerComponent;
      case 'rtsp':
        return RtspComponent;
      case 'ws':
        return WsComponent;
      case 'rtmp':
        return RtmpComponent;
    }
  }
  onDelete(e, comp: any) {
    let tam = {
      data: e,
      service: comp
    };
    this.openDialog(XacnhanComponent, tam);
  }
  convertFormatToInsert(arrService: any, strName: string, data: any) {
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
              isAdaptiveHLS: arrService.isAdaptiveHLS
            },
            link: arrService.link
          }
        }
        return tam
      case 'file':
        // if (loai != undefined) {
        console.log('capnhat2 arrService', arrService);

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
              isMotion: arrService.isMotion
            },
          }
        }
        if (arrService['isMotion'] == undefined)
          delete tam.file.config.isMotion;
        return tam;
      case 'timer':
        // if (loai != undefined) {
        console.log('capnhat2 arrService', arrService);

        tam = {
          timer: {
            enable: arrService.enable,
            outputID: arrService.outputID,
            outputNum: arrService.outputNum,
            config: {
              codec: arrService.codec,
              interval: arrService.interval,           // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
              rate: this.rateOutFile.find(x => x.value == arrService.rate).id,//arrService.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
              size: this.sizeOutFile.find(y => y.value == arrService.size).id,// arrService.size,
              type: arrService.type,
              timeStartFile: arrService.timeStartFile,
              timeEndFile: arrService.timeEndFile,
            },
          }
        }
        console.log('capnhat2 tam', tam);
        return tam
      case 'rtsp':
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
            tam = {
              file: {
                enable: 0,
                outputID: output.outputID,
                outputNum: output.outputNum,
                codec: output.config.codec,
                interval: output.config.interval,           // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
                rate: output.config.rate,//output.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
                size: output.config.size,// output.size,
                type: output.config.type,
                profileID: this.content.data.profileID
              }
            }
            break;
          case 'timer':
            tam = {
              timer: {
                enable: 0,
                outputID: output.outputID,
                outputNum: output.outputNum,
                codec: output.config.codec,
                interval: output.config.interval,           // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
                rate: output.config.rate,//output.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
                size: output.config.size,// output.size,
                type: output.config.type,
                profileID: this.content.data.profileID,
                timeStartFile: output.config.timeStartFile,// output.size,
                timeEndFile: output.config.timeEndFile,
              }
            }
            break;
          case 'rtsp':
            tam = {
              rtsp: {
                enable: 0,
                outputID: output.outputID,
                outputNum: output.outputNum,
                size: output.config.size,//output.size,
                codec: output.config.codec,
                link: output.link,
                profileID: this.content.data.profileID
              }
            }
            break;
          case 'ws':
            tam = {
              ws: {
                enable: 0,
                outputID: output.outputID,
                outputNum: output.outputNum,
                codec: output.config.codec,
                size: output.config.size,//output.size,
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
                codec: output.config.codec,
                size: output.config.size,//output.size,
                link: output.link,
                profileID: this.content.data.profileID
              }
            }
            break;
        }
      }
    }
    // }
    return tam;
  }
  ngAfterViewInit() {
    setTimeout(() => {
      if (this.toggleHLS)
        this.getElement(this.verticalNavChildren.first.nativeElement);
      if (this.toggleFile)
        this.getElement(this.verticalNavChildren1.first.nativeElement);
      if (this.toggleRtsp)
        this.getElement(this.verticalNavChildren2.first.nativeElement);
      if (this.toggleWs)
        this.getElement(this.verticalNavChildren3.first.nativeElement);
      if (this.toggleRtmp)
        this.getElement(this.verticalNavChildren4.first.nativeElement);
    }, 500);

  }
  getElement(NavChildrent: any) {
    let clrRow: any;
    setTimeout(() => {
      clrRow = NavChildrent.getElementsByTagName('clr-dg-row');
      if (clrRow.length > 0) {
        for (let i = 0; i < clrRow.length; i++) {
          const btn0 = clrRow[i].firstElementChild.getElementsByTagName("BUTTON")[0];
          const dBtn0 = btn0.getElementsByTagName("cds-icon")[0];
          dBtn0.setAttribute('title', 'Chọn');
        }
      }
    }, 1000);
    const clrVerticalFilter = NavChildrent.getElementsByTagName('clr-dg-filter');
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
    return this.renderer.parentNode(node);
  }
  getBodyElement(element) {
    let currentElement = element;
    while (this.getParentNode(currentElement) && this.getParentNode(currentElement).nodeName != 'HTML') {
      currentElement = this.getParentNode(currentElement)
    }
    return currentElement
  }
  sortObject(obj: any) {
    return Object.keys(obj)
      .sort().reduce((a, v) => {
        a[v] = obj[v];
        return a;
      }, {});
  }
}
