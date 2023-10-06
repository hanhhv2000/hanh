import { Component, OnInit, Inject, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClrForm } from '@clr/angular';
import { CLR_DIALOG_DATA, ClrDialogRef, ClrDialogService } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
const wsConfig = [
  {
    type: "0",
    name: "original image"
  },
  {
    type: "1",
    name: "106x60"
  },
  {
    type: "2",
    name: "213x120"
  },
  {
    type: "3",
    name: "426x240"
  },
  {
    type: "4",
    name: "640x360"
  },
  {
    type: "5",
    name: "854x480"
  },
  {
    type: "6",
    name: "1280x720"
  },
  {
    type: "7",
    name: "1920x1080"
  },
  {
    type: "8",
    name: "2560x1440"
  },
  {
    type: "9",
    name: "3840x2160"
  }
]
@Component({
  selector: 'app-ws',
  templateUrl: './ws.component.html',
  styleUrls: ['./ws.component.css']
})
export class WsComponent implements OnInit {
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
  // wsConfig: any = [];
  rtmp: boolean = true;
  sizeOutFile: any = [];
  // resOutRtsp: any = [];
  constructor(@Inject(CLR_DIALOG_DATA) public data, private fb: FormBuilder,
    private ser: ShareDataService,
    private api: ApiService,
    public dialogRef: ClrDialogRef<WsComponent>) {
    this.content = data.content;
    this.signUpForm = this.fb.group({
      codecOutWeb: ['', [Validators.required]],
      sizeOutWs: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.getMeta();
    this.GetInfo();
    // this.wsConfig = wsConfig;
  }
  GetInfo() {
    //console.log(this.content);

    // this.signUpForm.controls.interval.setValue('300');
    // this.signUpForm.controls.typeOutFile.setValue('mp4');
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.clearControls();
      if (this.content.stream == 'rtmp') {

        this.signUpForm.controls.codecOutWeb.setValue(0);
        this.signUpForm.get('codecOutWeb').disable();
      }
    } else {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // setTimeout(() => {
      // this.getMeta();
      if (this.content.stream == 'rtmp') {

        this.signUpForm.controls.codecOutWeb.setValue(0);
        this.signUpForm.get('codecOutWeb').disable();
      } else {
        this.signUpForm.get('codecOutWeb').enable();
        this.signUpForm.controls.codecOutWeb.setValue(this.content.data.codec === 'H264' ? 0 : 1);
      }
      this.signUpForm.controls.sizeOutWs.setValue(this.content.data.size);
      //   }, 200);
      setTimeout(() => {
        this.signUpForm.controls.sizeOutWs.setValue(this.sizeOutFile.find(y => y.value == this.content.data.size).id);// this.content.data.size);
      }, 200);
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

      for (let i = 0; i < tam[0].length; i++) {
        this.VideoCodecs.push({ id: i, value: tam[0][i] });
        //  this.tamCodecOutPhu.push({ id: i + 1, value: tam[0][i] });
      }

      this.sizeOutFile = this.RecordingResolutions[0];

    }
    catch (err) {
      console.log(err);
    };

  }
  submit() {
    let tam = {
      config: {
        codec: this.signUpForm.controls.codecOutWeb.value == '1' ? 'H265' : 'H264',
        size: this.signUpForm.controls.sizeOutWs.value,
      },
      outputId: this.content.data.outputId,
      outputNum: this.content.data.outputNum,
      index: this.content.data.index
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
    this.signUpForm.controls.codecOutWeb.setValue("")
    this.signUpForm.controls.sizeOutWs.setValue("");


  }
  // }

}
