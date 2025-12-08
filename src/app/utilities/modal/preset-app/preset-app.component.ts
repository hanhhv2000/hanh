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
  title = '';
  shapeTitle: string ='';
  btn_title: string;
  shape: string;
  status: string;
  ten: string;
  presetForm: FormGroup;
  isModalOpen:boolean = false;

   data:any;

  constructor( private fb: FormBuilder, private ser: ShareDataService) {
    // this.content = data.content;
    this.presetForm = this.fb.group({
      ten: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(32),
      ]],
    })
  }

  ngOnInit(): void {
    // this.loadData();
    this.isModalOpen = false;
  }
  openModal(title: string, data: any) {
    this.title = title;
    // this.shapeTitle = "plus-circle";
    this.data = data;
    this.isModalOpen = true;

    // console.log('data',data);
  if (this.data.Id === '') {
      // this.title = this.data.title;
      this.shapeTitle = this.data.shapeTitle;
    } else {
      this.title = this.data.title;
      this.shapeTitle = this.data.shapeTitle;
      this.presetForm.controls.ten.setValue(this.data.Name);

  }
}

  closeModal() {
    this.isModalOpen = false;
  }
  
  onUpdateCreate() {
    let tenpreset = this.presetForm.controls.ten.value;
    let favlist = new share_layoutConfigCam();
    favlist.Id = this.data.Id == '' ? '' : this.ser.replaceSpace(this.data.Id);//.replaceAll(' ', '');
    favlist.Name = tenpreset.toString().trimStart().trimEnd();
    favlist.dashboard = this.data.dashboard;
    favlist.playerConfig = this.data.playerConfig;
    favlist.cols = this.data.cols;
    favlist.rows = this.data.rows;
    this.ser.transferData('UpdateFavoriteLayout', favlist);
    this.isModalOpen = false;
    // this.dialogRef.close({ data: favlist });
  }
}
