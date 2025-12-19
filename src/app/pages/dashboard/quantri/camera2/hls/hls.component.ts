import { Component, OnInit, Inject, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClrForm } from '@clr/angular';
import { CLR_DIALOG_DATA, ClrDialogRef, ClrDialogService } from 'clr-dialog';
import { update } from 'lodash';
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
  toggleResolute: boolean = false;
  statusHLS: string = 'Không';
  constructor(@Inject(CLR_DIALOG_DATA) public data, private fb: FormBuilder,
    private ser: ShareDataService,
    private api: ApiService,
    public dialogRef: ClrDialogRef<HlsComponent>) {
    this.content = data.content;
    this.signUpForm = this.fb.group({
      codecOutHLS: ['', [Validators.required]],
      resolute: ['', []]
    });
  }

  ngOnInit(): void {
    this.GetInfo();
    this.getMeta();
  }
  GetInfo() {
    this.clearControls();
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.toggleResolute = false;
    } else {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // this.toggleResolute = this.content.data.isAdaptiveHLS == undefined ? false : this.content.data.isAdaptiveHLS;
      this.getMeta();
      setTimeout(() => {
        this.signUpForm.controls.codecOutHLS.setValue(this.content.data.codec == 'H264' ? 0 : 1)
        this.toggleResolute = this.content.data.isAdaptiveHLS == undefined ? false : this.content.data.isAdaptiveHLS;
      }, 200);
    }
    // console.log('old', this.content)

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
        else if (d.metaId === 'VideoBrands') {
          s = JSON.parse(d.metaValue);
        }
      })
      for (let i = 0; i < tam[0].length; i++) {
        this.VideoCodecs.push({ id: i, value: tam[0][i] });
      }

    }
    catch (err) {
      console.log(err);
    };

  }
  submit() {
    // let tam = {
    //   config: {
    //     codec: this.signUpForm.controls.codecOutHLS.value == '1' ? 'H265' : 'H264',
    //     isAdaptiveHLS: this.toggleResolute
    //   },
    //   outputID: this.content.data.outputID,
    //   outputNum: this.content.data.outputNum,
    //   index: this.content.data.index,
    //   link: this.content.data.link
    // }
    let data = {
      codec: this.signUpForm.controls.codecOutHLS.value == '1' ? 'H265' : 'H264',
      isAdaptiveHLS: this.toggleResolute,
      outputID: this.content.data.outputID,
      outputNum: this.content.data.outputNum,
      index: this.content.data.index,
      link: this.content.data.link,
      enable: 1,
      profileID: this.content.data.profileID
    }

    // let newObj = JSON.stringify(this.sortObject(data));
    // let oldObj = JSON.stringify(this.sortObject(this.content.data));
    const controls = this.signUpForm.controls;
    this.clrForm.markAsTouched();
    if (this.signUpForm.invalid) {
      Object.keys(controls).forEach((controlName) =>
        controls[controlName].markAsTouched()
      );
      this.ser.showInfo("Kiểm tra dữ liệu nhập!");
      return false;
    }
    else {
      //   if (newObj === oldObj) {
      //     this.ser.showInfo('Dữ liệu nhập không thay đổi');
      //     this.modal = true;
      //     return false;
      //   } else {
      this.dialogRef.close({ data: data });
      this.modal = false;
      // }
    }
  }
  clearControls() {
    this.signUpForm.controls.codecOutHLS.setValue("")
  }
  clearHls() {
    this.signUpForm.controls.restreamHLS.setValue("");
    this.signUpForm.controls.codecOutHLS.setValue("")
    //  this.OptionsCodecOutHls = [];
  }
  isResoluionChange() {
    this.toggleResolute = !this.toggleResolute;
    // this.toggleHLS = !this.toggleHLS;
    this.statusHLS = this.toggleResolute == true ? 'Có' : 'Không';
  }
  sortObject(obj: any) {
    return Object.keys(obj)
      .sort().reduce((a, v) => {
        a[v] = obj[v];
        return a;
      }, {});
  }

}
