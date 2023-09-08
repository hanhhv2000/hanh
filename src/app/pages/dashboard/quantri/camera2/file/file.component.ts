import { Component, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CLR_DIALOG_DATA, ClrDialogRef, ClrDialogService } from 'clr-dialog';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-file',
  templateUrl: './file.component.html',
  styleUrls: ['./file.component.css']
})
export class FileComponent implements OnInit {
  modal: boolean = true;
  content: any;
  VideoOutputTypes: any = [];
  RecordingFPSs: any = [];
  RecordingResolutions: any = [];
  MjpegResolutions: any = [];
  RtspRestreamTypes: any = [];
  signUpForm: FormGroup;
  meta: any = [];
  VideoCodecs: any = [];
  btn_title: string;
  shape: string;
  title: string;
  shapeTitle: string;
  codecOutFile: any = [];
  sizeOutMjpeg: any = [];
  resOutRtsp: any = [];
  bands: any = [];
  OptionsType: any = [{ id: 0, value: 'mp4' }];
  restreamHLS: any = [];
  restreamFILE: any = [];
  codecOutFILE: any = [];
  rateOutFile: any = [];
  sizeOutFile: any = [];
  constructor(@Inject(CLR_DIALOG_DATA) public data, private fb: FormBuilder,
    private _clrDialogService: ClrDialogService,
    private api: ApiService,
    public dialogRef: ClrDialogRef<FileComponent>) {
    this.content = data.content;
    this.signUpForm = this.fb.group({
      // codecOutHLS: ['', []],
      checkFILE: ['', []],
      restreamFILE: ['', []],
      codecOutFILE: ['', []],
      interval: ['', [Validators.maxLength(5),]],
      rateOutFile: ['', []],
      sizeOutFile: ['', []],
      typeOutFile: ['', []],
    });
  }

  ngOnInit(): void {
    this.getMeta();
    this.GetInfo();

  }
  GetInfo() {
    console.log(this.content);
    let fi = this.content.data;
    this.clearControls();
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // this.quyen = '';
      // this.options = 'http://';
      // this.clearControls();
      this.signUpForm.controls.interval.setValue('300');
      this.signUpForm.controls.typeOutFile.setValue(0);
    } else {

      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // setTimeout(() => {
      //  this.getMeta();
      //  let r: number;
      //  let s: number;
      setTimeout(() => {
        // r = this.rateOutFile.find(y => y.value == fi.rate).id
        this.signUpForm.controls.rateOutFile.setValue(this.rateOutFile.find(y => y.value == fi.rate).id);
        // s = this.sizeOutFile.find(y => y.value == fi.size).id
        this.signUpForm.controls.sizeOutFile.setValue(this.sizeOutFile.find(y => y.value == fi.size).id);
        // console.log('rate', r, s);
      }, 200);


      // this.signUpForm.controls.codecOutHLS.setValue(this.content.data.codec === 'H264' ? 0 : 1)
      //   }, 200);
      // setTimeout(() => {
      //   this.selectedCamera(this.content.data);
      // }, 300);
      this.signUpForm.controls.codecOutFILE.setValue(fi.codec == 'H264' ? 0 : 1);
      this.signUpForm.controls.interval.setValue(fi.interval);
      // let rate = this.rateOutFile.filter(r => d.id == d.output.file.config.rate);

      //let size = this.sizeOutFile.filter(s => s.id == d.output.file.config.size);

      this.signUpForm.controls.typeOutFile.setValue((fi.type == 'mp4' || fi.type == 'MP4') ? 0 : '');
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
      // const arr = s.map(object => object);
      // for (var i = 0; i < arr.length; i++) {
      //   this.bands.push({ value: arr[i].id, text: arr[i].value });
      // }
      for (let i = 0; i < tam[0].length; i++) {
        this.VideoCodecs.push({ id: i, value: tam[0][i] });
        //  this.tamCodecOutPhu.push({ id: i + 1, value: tam[0][i] });
      }
      // this.restreamHLS = this.VideoOutputTypes[0];
      // this.restreamFILE = this.VideoOutputTypes[0];
      //  this.RestPhu = this.VideoOutputTypes[0];
      // this.codecOutWeb = this.VideoOutputTypes[0];

      this.rateOutFile = this.RecordingFPSs[0];
      this.sizeOutFile = this.RecordingResolutions[0];
      //  this.sizeOutMjpeg = this.MjpegResolutions[0];
      // this.resOutRtsp = this.RtspRestreamTypes[0];
      //console.log('rate', this.rateOutFile);
    }
    catch (err) {
      console.log(err);
    };

  }
  submit() {
    let tam = {
      config: {
        codec: this.signUpForm.controls.codecOutFILE.value == 0 ? 'H264' : 'H265',    // Postman: Get meta by id "VideoCodecs"
        interval: this.signUpForm.controls.interval.value > 0 ? parseInt(this.signUpForm.controls.interval.value) : 300,           // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
        rate: this.signUpForm.controls.rateOutFile.value,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
        size: this.signUpForm.controls.sizeOutFile.value,
        type: this.signUpForm.controls.typeOutFile.value == 0 ? 'MP4' : '',                // loại file, tạm thời chưa có tác dụng, mặc định = "mp4"
      },
      outputId: this.content.data.outputId,
      outputNum: this.content.data.outputNum,
      // link: this.content.data.link
    }
    //console.log('tam', tam)
    this.dialogRef.close({ data: tam });
    this.modal = false;
  }
  clearControls() {

    // this.signUpForm.controls.checkHLS.setValue(false);
    this.signUpForm.controls.codecOutFILE.setValue("")
    this.signUpForm.controls.interval.setValue('');
    this.signUpForm.controls.typeOutFile.setValue(0);
    this.signUpForm.controls.rateOutFile.setValue('');
    this.signUpForm.controls.sizeOutFile.setValue('')

    // this.clearHls();
    // this.signUpForm.controls.checkFILE.setValue(false);
    // this.clearFile();

    // // this.signUpForm.controls.checkMJPEG.setValue(false);
    // // this.clearmjpeg();
    // this.signUpForm.controls.checkRTSP.setValue(false);
    // this.clearrtsp();
    // this.signUpForm.controls.checkWebSocket.setValue(false);
    // this.clearWeb();

  }
  clearHls() {
    this.signUpForm.controls.restreamHLS.setValue("");
    this.signUpForm.controls.codecOutHLS.setValue("")
    //  this.OptionsCodecOutHls = [];
  }

}
