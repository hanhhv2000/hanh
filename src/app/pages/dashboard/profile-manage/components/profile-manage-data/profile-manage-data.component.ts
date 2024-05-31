import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ProfileManageDataBodyComponent } from './profile-manage-data-body/profile-manage-data-body.component';

@Component({
  selector: 'app-profile-manage-data',
  templateUrl: './profile-manage-data.component.html',
  styleUrls: ['./profile-manage-data.component.css']
})
export class ProfileManageDataComponent implements OnInit {
  @ViewChild("bodyFace", {read: ProfileManageDataBodyComponent}) bodyFace: ProfileManageDataBodyComponent;
  constructor() { }

  ngOnInit(): void {
  }

  refreshFace(e){
    console.log('manage ',e);
    this.bodyFace.refresh_Face();
  }



}
