import { Component, OnInit, Inject, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CLR_DIALOG_DATA, ClrDialogRef, ClrDialogService } from 'clr-dialog';
import { ApiService } from 'src/app/services/api.service';
import { HlsComponent } from '../hls/hls.component';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ClrForm } from '@clr/angular';
// const rtspConfig = [
//   {
//     type: "0",
//     name: "original image"
//   },
//   {
//     type: "1",
//     name: "106x60"
//   },
//   {
//     type: "2",
//     name: "213x120"
//   },
//   {
//     type: "3",
//     name: "426x240"
//   },
//   {
//     type: "4",
//     name: "640x360"
//   },
//   {
//     type: "5",
//     name: "854x480"
//   },
//   {
//     type: "6",
//     name: "1280x720"
//   },
//   {
//     type: "7",
//     name: "1920x1080"
//   },
//   {
//     type: "8",
//     name: "2560x1440"
//   },
//   {
//     type: "9",
//     name: "3840x2160"
//   }
// ]
@Component({
  selector: 'app-rtsp',
  templateUrl: './rtsp.component.html',
  styleUrls: ['./rtsp.component.css']
})
export class RtspComponent implements OnInit {
  @ViewChild(ClrForm, { static: false }) clrForm: ClrForm;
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
  resOutRtsp: any = [];
  constructor(@Inject(CLR_DIALOG_DATA) public data, private fb: FormBuilder,
    private ser: ShareDataService,
    private api: ApiService,
    public dialogRef: ClrDialogRef<HlsComponent>) {
    this.content = data.content;
    this.signUpForm = this.fb.group({
      resOutRtsp: ['', [Validators.required]],
      codecOutRtsp: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.getMeta();
    this.GetInfo();
    //this.resOutRtsp = rtspConfig;
  }
  GetInfo() {
    console.log(this.content);
    this.clearControls();
    // this.signUpForm.controls.interval.setValue('300');
    // this.signUpForm.controls.typeOutFile.setValue('mp4');
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // this.quyen = '';
      // this.options = 'http://';
      //   this.clearControls();
    } else {

      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // setTimeout(() => {
      // this.getMeta();
      setTimeout(() => {
        this.signUpForm.controls.resOutRtsp.setValue(this.resOutRtsp.find(y => y.value == this.content.data.size).id);
      }, 200);

      this.signUpForm.controls.codecOutRtsp.setValue(this.content.data.codec == 'H264' ? 0 : 1);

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
      // this.restreamHLS = this.VideoOutputTypes[0];
      // this.restreamFILE = this.VideoOutputTypes[0];
      //  this.RestPhu = this.VideoOutputTypes[0];
      // this.codecOutWeb = this.VideoOutputTypes[0];

      // this.rateOutFile = this.RecordingFPSs[0];
      this.resOutRtsp = this.RecordingResolutions[0];
      // this.sizeOutMjpeg = this.MjpegResolutions[0];
      ///  this.resOutRtsp = this.RtspRestreamTypes[0];
      // console.log(this.RecordingResolutions[0]);
    }
    catch (err) {
      console.log(err);
    };

  }
  submit() {
    let tam = {
      config: {
        size: this.signUpForm.controls.resOutRtsp.value,
        codec: this.signUpForm.controls.codecOutRtsp.value == '1' ? 'H265' : 'H264',
      },
      outputId: this.content.data.outputId,
      outputNum: this.content.data.outputNum,
      index: this.content.data.index,
    }
    const controls = this.signUpForm.controls;
    this.clrForm.markAsTouched();
    if (this.signUpForm.invalid) {
      Object.keys(controls).forEach((controlName) =>
        controls[controlName].markAsTouched()
      );
      this.ser.showInfo("Kiểm tra dữ liệu nhập!");
      return false;
    } else {
      this.dialogRef.close({ data: tam });
      this.modal = false;
    }
  }
  clearControls() {

    // this.signUpForm.controls.checkHLS.setValue(false);
    this.signUpForm.controls.resOutRtsp.setValue("")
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

}
