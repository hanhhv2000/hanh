import { Component, OnInit, Inject, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClrForm } from '@clr/angular';
import { CLR_DIALOG_DATA, ClrDialogRef, ClrDialogService } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-hls',
  templateUrl: './hls.component.html',
  styleUrls: ['./hls.component.css']
})
export class HlsComponent implements OnInit {
  @ViewChild(ClrForm, { static: false }) clrForm: ClrForm;
  modal: boolean = true;
  content: any;
  signUpForm: FormGroup;
  meta: any = [];
  VideoCodecs: any = [];
  btn_title: string;
  shape: string;
  title: string;
  shapeTitle: string;
  constructor(@Inject(CLR_DIALOG_DATA) public data, private fb: FormBuilder,
    private ser: ShareDataService,
    private api: ApiService,
    public dialogRef: ClrDialogRef<HlsComponent>) {
    this.content = data.content;
    this.signUpForm = this.fb.group({
      codecOutHLS: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.GetInfo();
    this.getMeta();
  }
  GetInfo() {
    console.log(this.content);
    this.clearControls();

    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
    } else {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // 
      this.getMeta();
      setTimeout(() => {
        this.signUpForm.controls.codecOutHLS.setValue(this.content.data.codec == 'H264' ? 0 : 1)
      }, 200);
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
        // else if (d.metaId === 'VideoOutputTypes')
        //   this.VideoOutputTypes.push(JSON.parse(d.metaValue))
        // else if (d.metaId === 'RecordingFPSs')
        //   this.RecordingFPSs.push(JSON.parse(d.metaValue))
        // else if (d.metaId === 'RecordingResolutions')
        //   this.RecordingResolutions.push(JSON.parse(d.metaValue));
        // else if (d.metaId === 'MjpegResolutions')
        //   this.MjpegResolutions.push(JSON.parse(d.metaValue));
        // else if (d.metaId === 'RtspRestreamTypes')
        //   this.RtspRestreamTypes.push(JSON.parse(d.metaValue));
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
      // this.sizeOutFile = this.RecordingResolutions[0];
      // this.sizeOutMjpeg = this.MjpegResolutions[0];
      // this.resOutRtsp = this.RtspRestreamTypes[0];
      //  console.log(this.VideoCodecs);
    }
    catch (err) {
      console.log(err);
    };

  }
  submit() {
    let tam = {
      config: {
        codec: this.signUpForm.controls.codecOutHLS.value == '1' ? 'H265' : 'H264',
      },
      outputID: this.content.data.outputID,
      outputNum: this.content.data.outputNum,
      index: this.content.data.index,
      link: this.content.data.link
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
    this.signUpForm.controls.codecOutHLS.setValue("")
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
