import { Component, OnInit, Inject, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CLR_DIALOG_DATA, ClrDialogRef, ClrDialogService } from 'clr-dialog';
import { CapnhatCameraComponent } from '../../camera/capnhat-camera/capnhat-camera.component';
import { ApiService } from 'src/app/services/api.service';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ClrForm } from '@clr/angular';
import { CammeraChinhComponent } from '../../camera/cammera-chinh/cammera-chinh.component';

@Component({
  selector: 'app-capnhatcamera2',
  templateUrl: './capnhatcamera2.component.html',
  styleUrls: ['./capnhatcamera2.component.css']
})
export class Capnhatcamera2Component implements OnInit {
  modal: boolean = true;
  content: any;
  title = '';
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
  // cameraName: any = [];

  constructor(@Inject(CLR_DIALOG_DATA) public data, private fb: FormBuilder, private _clrDialogService: ClrDialogService,
    public dialogRef: ClrDialogRef<CapnhatCameraComponent>, private api: ApiService, private ser: ShareDataService) {
    this.content = data.content;
    this.signUpForm = this.fb.group({
      rtsp: ['', [
        Validators.required,
        Validators.maxLength(260),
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
  }
  GetInfo() {
    // console.log(this.content);

    this.signUpForm.controls.interval.setValue('300');
    this.signUpForm.controls.typeOutFile.setValue('mp4');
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
      this.sizeOutMjpeg = this.MjpegResolutions[0];
      this.resOutRtsp = this.RtspRestreamTypes[0];
      //  console.log(this.VideoCodecs);
    }
    catch (err) {
      console.log(err);
    };

  }
  selectedCamera(d: any) {

    this.clearControls();
    // let co = d.codec == 'H264' ? 0 : 1;
    console.log(d);
    this.signUpForm.controls.rtsp.setValue(d.rtsp);
    this.signUpForm.controls.codecInput.setValue(d.codec == 'H264' ? 0 : 1);
    //  console.log(d.input.codec);
    if (d.output !== undefined) {
      d.output.forEach(l => {
        switch (l.service) {
          case 'hls':
            this.hlsDisable = true;
            this.signUpForm.controls.checkHLS.setValue(true);
            // this.signUpForm.controls.restreamHLS.patchValue(l.config.restreamType);
            // setTimeout(() => {
            //   this.codecOutHLS = l.config.restreamType == '0' ? this.tamCodecOutPhu.filter(d => d.id == '0') : this.tamCodecOutPhu.filter(d => d.id == '1' || d.id == '2');
            // }, 200);
            //  console.log(l.config.codec)
            this.signUpForm.controls.codecOutHLS.setValue(l.config.codec === 'H264' ? 0 : 1);
            break;
          case 'file':
            this.fileDisable = true;
            this.signUpForm.controls.checkFILE.setValue(true);
            // this.signUpForm.controls.restreamFILE.setValue(l.config.recordType)
            // setTimeout(() => {
            //   this.codecOutFile = l.config.recordType == '0' ? this.tamCodecOutPhu.filter(c => c.id == '0') : this.tamCodecOutPhu.filter(c => c.id == '1' || c.id == '2');
            //   //  console.log(d.output.file.config.codec);
            // }, 200);
            this.signUpForm.controls.codecOutFILE.setValue(l.config.codec == 'H264' ? 0 : 1);
            this.signUpForm.controls.interval.setValue(l.config.interval);
            // let rate = this.rateOutFile.filter(r => d.id == d.output.file.config.rate);
            this.signUpForm.controls.rateOutFile.setValue(l.config.rate);
            //let size = this.sizeOutFile.filter(s => s.id == d.output.file.config.size);
            this.signUpForm.controls.sizeOutFile.setValue(l.config.size);
            this.signUpForm.controls.typeOutFile.setValue((l.config.type == 'mp4' || l.config.type == 'MP4') ? 0 : '');
            break;
          // case 'mjpeg':
          //   this.mjpegDisable = true;
          //   this.signUpForm.controls.checkMJPEG.setValue(true);
          //   // let mjpeg = this.sizeOutMjpeg.filter(m => m.id == d.output.mjpeg.config.size);
          //   this.signUpForm.controls.sizeOutMjpeg.setValue(l.config.size);
          //   break;
          case 'rtsp':
            this.rtspDisable = true;
            this.signUpForm.controls.checkRTSP.setValue(true);
            this.signUpForm.controls.resOutRtsp.setValue(l.config.restreamType)
            break;
          case 'ws':
            this.webDisable = true;
            this.signUpForm.controls.checkWebSocket.setValue(true);
            this.signUpForm.controls.codecOutWeb.setValue(l.config.codec == 'H264' ? 0 : 1);
            break;

        }
      })
    }
    // if (d.output.hls.enable == 1) {
    //   this.hlsDisable = true;
    //   this.signUpForm.controls.checkHLS.setValue(d.output.hls.enable == 1 ? true : false);
    //   this.signUpForm.controls.restreamHLS.setValue(d.output.hls.config.restreamType);
    //   setTimeout(() => {
    //     this.codecOutHLS = d.output.hls.config.restreamType == '0' ? this.tamCodecOutPhu.filter(d => d.id == '0') : this.tamCodecOutPhu.filter(d => d.id == '1' || d.id == '2');
    //   }, 200);
    //   //let codecOutHLS: any = this.codecOutHLS.filter(a => a.value == d.output.hls.config.codec);
    //   this.signUpForm.controls.codecOutHLS.setValue(d.output.hls.config.restreamType == '0' ? 0 : d.output.hls.config.codec == 'H264' ? 1 : 2);
    //   // }
    //   // console.log(codecOutHLS);
    // } else
    //   this.signUpForm.controls.checkHLS.setValue(false);

    // if (d.output.file !== undefined) {
    //   this.fileDisable = true;
    //   this.signUpForm.controls.checkFILE.setValue(true);
    //   this.signUpForm.controls.restreamFILE.setValue(d.output.file.config.recordType)
    //   setTimeout(() => {
    //     this.codecOutFile = d.output.file.config.recordType == '0' ? this.tamCodecOutPhu.filter(c => c.id == '0') : this.tamCodecOutPhu.filter(c => c.id == '1' || c.id == '2');
    //     //  console.log(d.output.file.config.codec);
    //   }, 200);
    //   this.signUpForm.controls.codecOutFILE.setValue(d.output.file.config.recordType == '0' ? 0 : d.output.file.config.codec == 'H264' ? 1 : 2);
    //   this.signUpForm.controls.interval.setValue(d.output.file.config.interval);
    //   // let rate = this.rateOutFile.filter(r => d.id == d.output.file.config.rate);
    //   this.signUpForm.controls.rateOutFile.setValue(d.output.file.config.rate);
    //   //let size = this.sizeOutFile.filter(s => s.id == d.output.file.config.size);
    //   this.signUpForm.controls.sizeOutFile.setValue(d.output.file.config.size);
    //   this.signUpForm.controls.typeOutFile.setValue(d.output.file.config.fileType == 'mp4' ? 0 : '');
    // this.formGroup.controls.type.setValue(this.selectedCam.output.file.config.fileType == 'mp4' ? 0 : '');
    //}
    // if (d.output.mjpeg.enable == 1) {
    //   this.mjpegDisable = true;
    //   this.signUpForm.controls.checkMJPEG.setValue(true);
    //   // let mjpeg = this.sizeOutMjpeg.filter(m => m.id == d.output.mjpeg.config.size);
    //   this.signUpForm.controls.sizeOutMjpeg.setValue(d.output.mjpeg.config.size);
    // }
    // if (d.output.rtsp.enable == 1) {
    //   this.rtspDisable = true;
    //   this.signUpForm.controls.checkRTSP.setValue(true);
    //   // let rtsp = this.resOutRtsp.filter(m => m.id == d.output.rtsp.config.restreamType);
    //   this.signUpForm.controls.resOutRtsp.setValue(d.output.rtsp.config.restreamType)
    //   // this.signUpForm.controls.resOutRtsp.setValue({ id: d.output.rtsp.config.size, value: rtsp[0].value })
    // }
    // if (d.output.ws.enable == 1) {
    //   this.webDisable = true;
    //   this.signUpForm.controls.checkWebSocket.setValue(true);
    //   // let ws = this.VideoCodecs.filter(m=> m.id == d.output.ws.config.restreamType);
    //   this.signUpForm.controls.codecOutWeb.setValue(d.output.ws.config.codec == 'H264' ? 0 : 1);
    // }

  }
  async submit() {
    // console.log('tam ', this.signUpForm.controls.codecInput.value);
    let nu = this.content.data.note?.num;
    // console.log('nu', nu)
    let body: any = {

      input: [{
        rtsp: this.signUpForm.controls.rtsp.value,
        codec: this.signUpForm.controls.codecInput.value == 0 ? 'H264' : 'H265',
        note: {
          num: nu == undefined ? undefined : nu
        },
        profileID: nu == undefined ? undefined : this.content.data.profileID,
        output: []

        //   output: [{
        //     service: 'hls',
        //     //  enable: this.signUpForm.controls.checkHLS.value == true ? 1 : 0,
        //     config: {
        //       codec: this.signUpForm.controls.codecOutHLS.value == 1 ? 'H264' : 2 ? 'H265' : '',
        //       restreamType: this.signUpForm.controls.restreamHLS.value,
        //       outputNum: undefined
        //     },

        //   },
        //   {
        //     service: 'file',
        //     // enable: this.signUpForm.controls.checkFILE.value == true ? 1 : 0,
        //     config: {
        //       codec: this.signUpForm.controls.codecOutFILE.value == 1 ? 'H264' : 2 ? 'H265' : '',    // Postman: Get meta by id "VideoCodecs"
        //       interval: this.signUpForm.controls.interval.value > 0 ? parseInt(this.signUpForm.controls.interval.value) : 300,           // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
        //       rate: this.signUpForm.controls.rateOutFile.value,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
        //       size: this.signUpForm.controls.sizeOutFile.value,
        //       fileType: this.signUpForm.controls.typeOutFile.value == 0 ? 'mp4' : '',                // loại file, tạm thời chưa có tác dụng, mặc định = "mp4"
        //       recordType: this.signUpForm.controls.restreamFILE.value,
        //       outputNum: undefined
        //     },

        //   },
        //   {
        //     service: 'mjpeg',
        //     enable: this.signUpForm.controls.checkMJPEG.value == true ? 1 : 0,
        //     config: {
        //       size: this.signUpForm.controls.sizeOutMjpeg.value,
        //       outputNum: undefined
        //       // Gọi api để lấy danh sách đưa lên GUI. Postman: Get meta by id "MjpegResolutions"
        //     },

        //   },
        //   {
        //     service: 'rtsp',
        //     enable: this.signUpForm.controls.checkRTSP.value == true ? 1 : 0,
        //     config: {
        //       restreamType: this.signUpForm.controls.resOutRtsp.value,
        //       outputNum: undefined
        //     },

        //   },
        //   {
        //     service: 'ws',
        //     enable: this.signUpForm.controls.checkWebSocket.value == true ? 1 : 0,
        //     config: {
        //       codec: this.signUpForm.controls.codecOutWeb.value == 0 ? 'H264' : 'H265',
        //       outputNum: undefined       // Postman: Get meta by id "VideoCodecs"
        //     },
        //   }]
      }]
    }
    // }
    //  let so = body.input[0].output.length;
    if (this.signUpForm.controls.checkHLS.value == true) {
      let hl = this.content.data.output?.filter(i => i.service === 'hls');
      console.log('hl', hl, body);
      // if (hl !== undefined) {
      body.input[0].output.push(
        {
          service: 'hls',
          config: {
            codec: this.signUpForm.controls.codecOutHLS.value == 0 ? 'H264' : 'H265',
          },
          outputId: hl == undefined ? undefined : hl[0].outputId,
          outputNum: hl !== undefined ? hl[0].outputNum : undefined,
        })
      //  so = so + 1;
      //  }
    }
    //  body.input[0].output[0] = undefined;
    if (this.signUpForm.controls.checkFILE.value == true) {

      // if (this.content.data > 0) {
      let fi = this.content.data.output?.filter(i => i.service === 'file');
      console.log('fi', fi);
      body.input[0].output.push(
        {
          service: 'file',
          config: {
            codec: this.signUpForm.controls.codecOutFILE.value == 0 ? 'H264' : 'H265',    // Postman: Get meta by id "VideoCodecs"
            interval: this.signUpForm.controls.interval.value > 0 ? parseInt(this.signUpForm.controls.interval.value) : 300,           // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
            rate: this.signUpForm.controls.rateOutFile.value,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
            size: this.signUpForm.controls.sizeOutFile.value,
            type: this.signUpForm.controls.typeOutFile.value == 0 ? 'MP4' : '',                // loại file, tạm thời chưa có tác dụng, mặc định = "mp4"
          },
          outputId: fi == undefined ? undefined : fi[0].outputId,
          outputNum: fi !== undefined ? fi[0].outputNum : undefined,
        })
      //  so = so + 1;

    }

    if (this.signUpForm.controls.checkRTSP.value == true) {
      let rt = this.content.data.output?.filter(i => i.service === 'rtsp');
      console.log('rt', rt, body);
      body.input[0].output.push({
        service: 'rtsp',
        //  enable: this.signUpForm.controls.checkRTSP.value == true ? 1 : 0,
        config: {
          restreamType: this.signUpForm.controls.resOutRtsp.value,
          //  outputNum: so + 1
        },
        outputId: rt.length == 0 ? undefined : rt[0].outputId,
        outputNum: rt.length > 0 ? rt[0].outputNum : undefined,
      })
      // so = so + 1;
    }
    //   body.input[0].output.splice(3, 1);
    if (this.signUpForm.controls.checkWebSocket.value == true) {
      let w = this.content.data.output?.filter(i => i.service === 'ws');
      console.log('w', w, body);
      body.input[0].output.push({
        service: 'ws',
        //   enable: this.signUpForm.controls.checkWebSocket.value == true ? 1 : 0,
        config: {
          codec: this.signUpForm.controls.codecOutWeb.value == 0 ? 'H264' : 'H265',
          //  outputNum: so + 1       // Postman: Get meta by id "VideoCodecs"
        },
        outputId: w.length == 0 ? undefined : w[0].outputId,
        outputNum: w.length > 0 ? w[0].outputNum : undefined,
      })
      // so = so + 1;
    }
    //   body.input[0].output.splice(4, 1);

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

    this.signUpForm.controls.checkHLS.setValue(false);
    this.clearHls();
    this.signUpForm.controls.checkFILE.setValue(false);
    this.clearFile();

    // this.signUpForm.controls.checkMJPEG.setValue(false);
    // this.clearmjpeg();
    this.signUpForm.controls.checkRTSP.setValue(false);
    this.clearrtsp();
    this.signUpForm.controls.checkWebSocket.setValue(false);
    this.clearWeb();

  }
  clearWeb() {
    this.signUpForm.controls.codecOutWeb.setValue("")
  }
  // clearmjpeg() {
  //   this.signUpForm.controls.sizeOutMjpeg.setValue("")
  // }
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
  onchangeCodecInput(e) {
    console.log(e);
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
      // let res = tam.address.residential == null ? '' : tam.address.residential + ', ';
      // let duong = tam.address.road == null ? '' : this.convertDuong(tam.address.road) + ', ';
      // let phuong = tam.address.suburb == null ? '' : this.convertPhuong(tam.address.suburb) + ', ';
      // let quan = tam.address.city_district == null ? '' : this.convertQuan(tam.address.city_district) + ', ';
      // let tp = tam.address.city == null ? '' : this.convertCity(tam.address.city);

      this.signUpForm.controls.vido.setValue(parseFloat(tam.lat).toFixed(6));
      this.signUpForm.controls.kinhdo.setValue(parseFloat(tam.lon).toFixed(6));
      // this.signUpForm.controls.diachi.setValue(res + duong + phuong + quan + tp);
    });
  }
}
