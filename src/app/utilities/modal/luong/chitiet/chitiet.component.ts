import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CLR_DIALOG_DATA, ClrDialogRef, ClrDialogService } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-chitiet',
  templateUrl: './chitiet.component.html',
  styleUrls: ['./chitiet.component.css']
})
export class ChitietComponent implements OnInit {
  content: any = [];
  modal: boolean = true;
  signUpForm: FormGroup;
  loading: boolean = false;
  serviceHLS: any = [];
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
  title: string = '';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  //signUpForm: FormGroup;
  meta: any = [];
  VideoOutputTypes: any = [];
  RecordingFPSs: any = [];
  RecordingResolutions: any = [];
  MjpegResolutions: any = [];
  RtspRestreamTypes: any = [];
  restreamHLS: any = [];
  restreamFILE: any = [];
  //RestPhu: any = [];
  codecOutHLS: any = [];
  codecOutFILE: any = [];
  rateOutFile: any = [];
  sizeOutFile: any = [];
  codecOutWeb: any = [];
  VideoCodecs: any = [];
  singleSelected: any = [];


  constructor(@Inject(CLR_DIALOG_DATA) public data, private fb: FormBuilder, private _clrDialogService: ClrDialogService,
    public dialogRef: ClrDialogRef<ChitietComponent>, private api: ApiService, private ser: ShareDataService) {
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
    })
  };
  //  { }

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
      // this.quyen = '';
      // this.options = 'http://';
      this.clearControls();
    } else {
      this.title = this.content.title + ' camera';
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // setTimeout(() => {
      this.getMeta();
      //   }, 200);
      setTimeout(() => {
        this.selectedCamera(this.content.data);
      }, 300);
    }
    //  this.getColorClass();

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
      // const arr = s.map(object => object);
      // for (var i = 0; i < arr.length; i++) {
      //   this.bands.push({ value: arr[i].id, text: arr[i].value });
      // }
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
      // this.resOutRtsp = this.RtspRestreamTypes[0];
      //console.log('size ', this.sizeOutFile);
    }
    catch (err) {
      console.log(err);
    };

  }
  selectedCamera(d: any) {
    this.clearControls();
    // console.log('d_hls', d);
    this.signUpForm.controls.rtsp.setValue(d.rtsp);
    this.signUpForm.controls.codecInput.setValue(d.codec == 'H264' ? 0 : 1);
    //  console.log(d.input.codec);
    if (d.output !== undefined) {
      d.output.forEach((l, idx) => {
        const key = Object.keys(l);
        switch (key[0]) {
          case 'hls':
            if (l.hls.enable == 1) {
              // this.hlsDisable = true;
              this.toggleHLS = true;
              this.statusHLS = 'Enalbe';
              this.serviceHLS.push({
                index: this.serviceHLS.length,
                profileID: l.hls.profileID,
                enable: l.hls.enable,
                outputID: l.hls.outputID,
                outputNum: l.hls.outputNum,
                codec: l.hls.config.codec,
                link: l.hls.link
              });
            }

            break;
          case 'file':
            if (l.file.enable == 1) {
              // this.fileDisable = true;
              this.toggleFile = true;
              this.statusFile = 'Enalbe';
              //   this.signUpForm.controls.checkFILE.setValue(true);
              this.serviceFile.push({
                index: this.serviceFile.length,
                profileID: l.file.profileID,
                enable: 1,
                outputID: l.file.outputID,
                outputNum: l.file.outputNum,
                codec: l.file.config.codec,
                interval: l.file.config.interval,
                rate: this.rateOutFile.find(y => y.id == l.file.config.rate).value,// tam.config.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
                size: this.sizeOutFile.find(x => x.id == l.file.config.size).value,// tam.config.size,
                // rate: l.file.config.rate,
                // size: l.file.config.size,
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
                profileID: l.rtsp.profileID,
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
                profileID: l.ws.profileID,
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
                profileID: l.rtmp.profileID,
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
      console.log('d', this.serviceWs);
    }

  }
  clearControls() {

    // this.signUpForm.controls.checkHLS.setValue(false);
    // this.clearHls();
    // this.signUpForm.controls.checkFILE.setValue(false);
    // this.clearFile();

    // // this.signUpForm.controls.checkMJPEG.setValue(false);
    // // this.clearmjpeg();
    // this.signUpForm.controls.checkRTSP.setValue(false);
    // this.clearrtsp();
    // this.signUpForm.controls.checkWebSocket.setValue(false);
    //this.clearWeb();

  }
  selectionChanged(e: any) {
    console.log(e, this.singleSelected);

  }
}
