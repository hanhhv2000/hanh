import { Component, OnInit } from '@angular/core';
import { ICreateFaceProfileData } from 'app/interfaces/face-profile';

@Component({
  selector: 'app-edit-face-profile-detail',
  templateUrl: './edit-face-profile-detail.component.html',
  styleUrls: ['./edit-face-profile-detail.component.css'],
})
export class EditFaceProfileDetailComponent implements OnInit {
  isOpenModal: boolean;

  constructor() {
    this.isOpenModal = false;
  }

  ngOnInit(): void {
    this.isOpenModal = false;
  }

  handleSubmit(data: ICreateFaceProfileData) {
    console.log('data', data);
  }
}
