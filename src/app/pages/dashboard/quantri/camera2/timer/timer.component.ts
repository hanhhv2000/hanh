import { Component, OnInit, Inject, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { ClrForm } from '@clr/angular';
import { CLR_DIALOG_DATA, ClrDialogRef, ClrDialogService } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';


function checkTimeLess(): ValidatorFn {
  return (control: FormControl) => {
    if (!control || !control.parent) {
      return null;
    }
    if (control.parent.get('timeStartFile').value !== "" && control.parent.get('timeEndFile').value !== "") {

      const _startHour = control.parent.get('timeStartFile').value.split(':')[0];
      const _startMinues = control.parent.get('timeStartFile').value.split(':')[1];
      const _start = new Date(Date.now());
      _start.setHours(_startHour);
      _start.setMinutes(_startMinues);

      const _endHour = control.parent.get('timeEndFile').value.split(':')[0];
      const _endMinues = control.parent.get('timeEndFile').value.split(':')[1];
      const _end = new Date(Date.now());
      _end.setHours(_endHour);
      _end.setMinutes(_endMinues);
      const elapsed = Math.abs((_end.getTime() - _start.getTime()) / 1000 / 60);

      if (elapsed >= 15) {
        return null;
      }
    } else return null;
    return { less15Minutes: true };
  };
}

@Component({
  selector: 'app-file',
  templateUrl: './timer.component.html',
  styleUrls: ['./timer.component.css']
})


export class TimerComponent implements OnInit {
  @ViewChild(ClrForm, { static: false }) clrForm: ClrForm;
  modal: boolean = true;
  content: any;
  // VideoOutputTypes: any = [];
  RecordingFPSs: any = [];
  RecordingResolutions: any = [];
  // MjpegResolutions: any = [];
  // RtspRestreamTypes: any = [];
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
  // restreamHLS: any = [];
  // restreamFILE: any = [];
  codecOutFILE: any = [];
  rateOutFile: any = [];
  sizeOutFile: any = [];
  constructor(@Inject(CLR_DIALOG_DATA) public data, private fb: FormBuilder,
    // @ViewChild(ClrForm, { static: false }) clrForm: ClrForm,
    private ser: ShareDataService,
    private api: ApiService,
    public dialogRef: ClrDialogRef<TimerComponent>) {
    this.content = data.content;
    this.signUpForm = this.fb.group({
      codecOutFILE: ['', [Validators.required]],
      interval: ['', [Validators.maxLength(5),]],
      rateOutFile: ['', [Validators.required]],
      sizeOutFile: ['', [Validators.required]],
      typeOutFile: ['', [Validators.required]],
      timeStartFile: ['', [Validators.required, checkTimeLess()]],
      timeEndFile: ['', [Validators.required, checkTimeLess()]],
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
      this.signUpForm.controls.interval.setValue('300');
      this.signUpForm.controls.typeOutFile.setValue(0);
    } else {

      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;

      setTimeout(() => {
        this.signUpForm.controls.rateOutFile.setValue(this.rateOutFile.find(y => y.value == fi.rate).id);
        this.signUpForm.controls.sizeOutFile.setValue(this.sizeOutFile.find(y => y.value == fi.size).id);
      }, 200);
      this.signUpForm.controls.codecOutFILE.setValue(fi.codec == 'H264' ? 0 : 1);
      this.signUpForm.controls.interval.setValue(fi.interval);
      this.signUpForm.controls.typeOutFile.setValue((fi.type == 'mp4' || fi.type == 'MP4') ? 0 : '');
      this.signUpForm.controls.timeStartFile.setValue(fi.timeStartFile ?? '');
      this.signUpForm.controls.timeEndFile.setValue(fi.timeEndFile ?? '');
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
        else if (d.metaId === 'RecordingFPSs')
          this.RecordingFPSs.push(JSON.parse(d.metaValue))
        else if (d.metaId === 'RecordingResolutions')
          this.RecordingResolutions.push(JSON.parse(d.metaValue));
      })
      for (let i = 0; i < tam[0].length; i++) {
        this.VideoCodecs.push({ id: i, value: tam[0][i] });
      }
      this.rateOutFile = this.RecordingFPSs[0];
      this.sizeOutFile = this.RecordingResolutions[0];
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
        type: this.signUpForm.controls.typeOutFile.value == 0 ? 'MP4' : '',                // loại file, tạm thời chưa có tác dụng, mặc định = "mp4",
        timeStartFile: this.signUpForm.controls.timeStartFile.value ?? '',
        timeEndFile: this.signUpForm.controls.timeEndFile.value ?? '', 
      },
      outputId: this.content.data.outputId,
      outputNum: this.content.data.outputNum,
    }
    const controls = this.signUpForm.controls;
    this.clrForm.markAsTouched();
    console.log('tam ', tam);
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
