import { Component, OnInit, Inject } from '@angular/core';
import { CLR_DIALOG_DATA } from 'clr-dialog';

@Component({
  selector: 'app-luong',
  templateUrl: './luong.component.html',
  styleUrls: ['./luong.component.css']
})
export class LuongComponent implements OnInit {
  loading: boolean = true;
  streamCamera: any = [];
  modal: boolean = true;
  shape: string;
  shapeTitle: string;
  content: any;
  constructor(@Inject(CLR_DIALOG_DATA) public data) {
    this.content = data.content;
  }

  ngOnInit(): void {
    console.log(this.content)
    // this.title = this.content.title + ' camera';
    this.shapeTitle = this.content.shapeTitle;
    // this.btn_title = this.content.btn_title;
    this.shape = this.content.shape;
    // setTimeout(() => {
    // this.getMeta();
    //   }, 200);

    setTimeout(() => {
      this.selectedCamera(this.content.data);
    }, 300);
  }
  submit() {

  }
  selectedCamera(d: any) {
    // this.clearControls();
    d.input.forEach(i => {
      this.streamCamera.push(i);
    })
    this.loading = false;
  }

}
