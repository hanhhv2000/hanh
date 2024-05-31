import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ProfileManageDataBodyComponent } from '../profile-manage-data-body/profile-manage-data-body.component';

@Component({
  selector: 'app-profile-manage-data-header',
  templateUrl: './profile-manage-data-header.component.html',
  styleUrls: ['./profile-manage-data-header.component.css']
})
export class ProfileManageDataHeaderComponent implements OnInit {
  @Output() addItemSuccess = new EventEmitter<boolean>();



  constructor() { }

  ngOnInit(): void {
  }

  addItemSuccessHeader(e){
    this.addItemSuccess.emit(e);
  }


}
