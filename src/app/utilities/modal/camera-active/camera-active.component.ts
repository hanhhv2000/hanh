import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { CLR_DIALOG_DATA } from 'clr-dialog';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-camera-active',
  templateUrl: './camera-active.component.html',
  styleUrls: ['./camera-active.component.css']
})
export class CameraActiveComponent implements OnInit {
  cameraModalVisible: boolean;
  content: any;
  title = '';
  shapeTitle: string
  btn_title: string;
  shape: string;
  TheResult: any = [];
  cameraForm: FormGroup;
  hlsDisable: boolean = false;
  fileDisable: boolean = false;
  mjpegDisable: boolean = false;
  webDisable: boolean = false;
  restreamHLS: any = [];
  codecOutHLS: any = [];
  restreamFILE: any = [];
  codecOutFile: any = [];
  rateOutFile: any = [];
  sizeOutFile: any = [];
  sizeOutMjpeg: any = [];
  meta: any = [];
  VideoOutputTypes: any = [];
  RecordingFPSs: any = [];
  RecordingResolutions: any = [];
  MjpegResolutions: any = [];
  RtspRestreamTypes: any = [];
  VideoCodecs: any = [];
  tamCodecOutPhu: any = [{ id: 0, value: 'None' }];
  mode: string;

  constructor( private fb: FormBuilder, private api: ApiService) {
    // this.content = data.content;
    this.cameraForm = this.fb.group({
      restreamHLS: ['', []],
      codecOutHLS: ['', []],

      restreamFILE: ['', []],
      codecOutFILE: ['', []],
      // interval: ['', [Validators.required, Validators.maxLength(45),]],
      rateOutFile: ['', []],
      sizeOutFile: ['', []],
      // typeOutFile: ['', [Validators.required]],

      // checkMJPEG: ['', []],
      sizeOutMjpeg: ['', []],

      // checkRTSP: ['', []],
      resOutRtsp: ['', []],

      // checkWebSocket: ['', []],
      codecOutWeb: ['', []],
    });
  }

  ngOnInit(): void {
    console.log(this.content);
    this.title = this.content.title;
    this.shapeTitle = this.content.shapeTitle;
    this.btn_title = this.content.btn_title;
    this.shape = this.content.shape;
    // this.hlsDisable = this.content.hls;
    // this.fileDisable = this.content.file;
    // this.mjpegDisable = this.content.mjpeg;
    // this.webDisable = this.content.ws;
    switch (this.content.mode) {
      case 'file':
        this.fileDisable = true;
        this.hlsDisable = false;
        // this.fileDisable = false;
        this.mjpegDisable = false;
        this.webDisable = false
        break;
      case 'ws':
        this.webDisable = true;
        // this.fileDisable = true;
        this.hlsDisable = false;
        this.fileDisable = false;
        this.mjpegDisable = false;
        break;
      case 'mjpeg':
        this.mjpegDisable = true;
        // this.fileDisable = true;
        this.hlsDisable = false;
        this.fileDisable = false;
        this.webDisable = false
        break;
      case 'hls':
        this.hlsDisable = true;
        this.webDisable = false;
        this.mjpegDisable = false;
        this.fileDisable = false;
        break;
    }
    this.getMeta();

    // }


  }
  async getMeta() {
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
      // this.RestPhu = this.VideoOutputTypes[0];
      // this.codecOutWeb = this.VideoOutputTypes[0];

      this.rateOutFile = this.RecordingFPSs[0];
      this.sizeOutFile = this.RecordingResolutions[0];
      this.sizeOutMjpeg = this.MjpegResolutions[0];
      // this.resOutRtsp = this.RtspRestreamTypes[0];
      // this.VideoCodecs.forEach(d => {
      //   let objIndex = this.VideoCodecs.findIndex(obj => obj.value == 'H264');
      //   this.VideoCodecs[objIndex].id = 1

      //   let obj_Index = this.VideoCodecs.findIndex((obj => obj.value == 'H265'));
      //   this.VideoCodecs[obj_Index].id = 2
      // })
      // this.VideoCodecs.forEach(d => {
      //   this.tamCodecOutPhu.push(d);
      // })
      //  console.log(this.restreamFILE);
    }
    catch (err) {
      console.log(err);
    };

  }
  closeModal() {
    this.cameraModalVisible = false;
  }
  setData() {
    let tam = {
      recordType: this.cameraForm.controls.restreamFILE.value, codec: this.cameraForm.controls.codecOutFILE.value == 1 ? 'H264' : this.cameraForm.controls.codecOutFILE.value ==2 ? 'H265' : '',
      rate: this.cameraForm.controls.rateOutFile.value, size: this.cameraForm.controls.sizeOutFile.value
    }
    // console.log(tam);
    this.TheResult.push(tam);
  }
  onclickrestreamHLS(e) {
    this.codecOutHLS = e == 0 ? this.tamCodecOutPhu.filter(d => d.id == '0') : this.tamCodecOutPhu.filter(d => d.id == '1' || d.id == '2');
  }
  onclickrestreamFILE(e) {
    this.codecOutFile = e.target.value == 0 ? this.tamCodecOutPhu.filter(d => d.id == '0') : this.tamCodecOutPhu.filter(d => d.id == '1' || d.id == '2');
  }
  onchangeCodecHLS(e) { }

}
