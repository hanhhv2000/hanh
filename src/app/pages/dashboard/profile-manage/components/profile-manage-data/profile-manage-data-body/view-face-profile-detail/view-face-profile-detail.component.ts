import { Component, Input, OnInit } from '@angular/core';
import { IFaceProfileData } from 'app/interfaces/face-profile';

@Component({
  selector: 'app-view-face-profile-detail',
  templateUrl: './view-face-profile-detail.component.html',
  styleUrls: ['./view-face-profile-detail.component.css'],
})
export class ViewFaceProfileDetailComponent implements OnInit {
  @Input() profileData: IFaceProfileData;
  @Input() face: any;
  isOpenModal: boolean;

  constructor() {
    this.isOpenModal = false;
  }

  ngOnInit(): void {}
}
