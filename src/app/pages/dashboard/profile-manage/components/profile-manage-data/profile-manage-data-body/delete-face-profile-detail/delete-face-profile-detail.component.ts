import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { IFaceProfileData } from 'app/interfaces/face-profile';
import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';
import { ApiService } from 'src/app/services/api.service';


@Component({
  selector: 'app-delete-face-profile-detail',
  templateUrl: './delete-face-profile-detail.component.html',
  styleUrls: ['./delete-face-profile-detail.component.css'],
})
export class DeleteFaceProfileDetailComponent implements OnInit {
  isOpenModal: boolean;
  profileData: IFaceProfileData;
  @Output() deletedItem = new EventEmitter<boolean>();

  constructor(private api: ApiService,  @Inject(CLR_DIALOG_DATA) public data,private _clrDialogService: ClrDialogRef<DeleteFaceProfileDetailComponent>) {
    this.isOpenModal = true;
    this.profileData = data.content.profileData;
  }

  ngOnInit(): void { 

  }

  async onDelete() {
    (async () => {
      try {
        const res = await this.api.deleteFace(this.profileData);
        console.log('onDelete ', res);
      } catch (error) {
        console.log(error);
      } finally {
        this.isOpenModal = false;
        this._clrDialogService.close({ data: true });
      }
    })();

  }

  
}
