import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-capnhat-camera',
  templateUrl: './capnhat-camera.component.html',
  styleUrls: ['./capnhat-camera.component.css']
})
export class CapnhatCameraComponent implements OnInit {
  don_vi: any = [];
  GroupCamera: any = [];
  Server: any = [];
  maCamera: string;
  tenCamera: string;
  selectedServer: any;
  selectedCamGroup: any;
  selectedDonvi: any;
  quyen: boolean = false;
  constructor() { }

  ngOnInit(): void {
  }
  selectOrg(e) {

  }
  selectGroupCam(e) { }

  selectServer(e) {

  }

}
