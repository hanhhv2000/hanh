import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { share_layoutConfigCam } from 'app/pages/share-data';
import { ShareDataService } from 'app/pages/share-data.service';
import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';

@Component({
  selector: 'app-preset-app',
  templateUrl: './preset-app.component.html',
  styleUrls: ['./preset-app.component.css']
})
export class PresetAppComponent implements OnInit {
  content: any;
  title = 'Cập nhật đơn vị';
  shapeTitle: string;
  btn_title: string;
  shape: string;
  status: string;
  ten: string;
  presetForm: FormGroup;
  // data:any;

  constructor(@Inject(CLR_DIALOG_DATA) public data, private fb: FormBuilder,
    public dialogRef: ClrDialogRef<PresetAppComponent>,
    private ser: ShareDataService) {
    this.content = data.content;
    this.presetForm = this.fb.group({
      ten: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(32),
      ]],
    })
  }

  ngOnInit(): void {
    this.loadData();
  }
  loadData() {
    if (this.content.Id === '') {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
    } else {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.presetForm.controls.ten.setValue(this.content.Name);
    }
  }
  onUpdateCreate() {
    let tenpreset = this.presetForm.controls.ten.value;
    let favlist = new share_layoutConfigCam();
    favlist.Id = this.content.Id == '' ? '' : this.ser.replaceSpace(this.content.Id);//.replaceAll(' ', '');
    favlist.Name = tenpreset.toString().trimStart().trimEnd();
    favlist.dashboard = this.content.dashboard;
    favlist.playerConfig = this.content.playerConfig;
    favlist.cols = this.content.cols;
    favlist.rows = this.content.rows;
    this.dialogRef.close({ data: favlist });
  }
}
