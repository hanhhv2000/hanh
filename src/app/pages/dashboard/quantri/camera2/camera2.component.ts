import { Component, OnInit, Inject } from '@angular/core';
import { CLR_DIALOG_DATA } from 'clr-dialog';

@Component({
  selector: 'app-camera2',
  templateUrl: './camera2.component.html',
  styleUrls: ['./camera2.component.css']
})
export class Camera2Component implements OnInit {
  modal: boolean = true;
  content: any;
  title = '';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  constructor(@Inject(CLR_DIALOG_DATA) public data) {
    this.content = data.content;
  }

  ngOnInit(): void {
    this.GetInfo();
  }
  submit() {

  }
  GetInfo() {
    // this.nhomCamera = this.content.groupCamera;
    // this.orgList = this.content.org;
    // this.Server = this.content.server;
    // this.signUpForm.controls.interval.setValue('300');
    // this.signUpForm.controls.typeOutFile.setValue('mp4');
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // this.quyen = '';
      // this.options = 'http://';
      // this.clearControls();
    } else {

      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // this.signUpForm.get('Ma').disable();
      // // this.signUpForm.controls.Ma.setValue()
      // this.selectedCamera(this.content.data);
    }
    //  this.getColorClass();
    // console.log(this.content.data);
  }
}
