import { Component, OnInit } from '@angular/core';
import { ICreateFaceProfileData } from 'app/interfaces/face-profile';

@Component({
  selector: 'app-add-new-profile-btn',
  templateUrl: './add-new-profile-btn.component.html',
  styleUrls: [],
})
export class AddNewProfileBtnComponent implements OnInit {
  isOpenModal: boolean;

  constructor() {
    this.isOpenModal = false;
  }

  ngOnInit(): void {}

  handleSubmit(data: ICreateFaceProfileData) {
    console.log('data', data);
  }
}
