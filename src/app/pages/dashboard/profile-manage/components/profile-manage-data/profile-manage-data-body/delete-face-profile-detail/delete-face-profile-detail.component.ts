import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-delete-face-profile-detail',
  templateUrl: './delete-face-profile-detail.component.html',
  styleUrls: ['./delete-face-profile-detail.component.css'],
})
export class DeleteFaceProfileDetailComponent implements OnInit {
  isOpenModal: boolean;

  constructor() {
    this.isOpenModal = false;
  }

  ngOnInit(): void {}
}
