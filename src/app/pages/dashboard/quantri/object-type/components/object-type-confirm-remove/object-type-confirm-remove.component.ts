import { Component, Inject, OnInit } from '@angular/core';
import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';

@Component({
  selector: 'app-object-type-confirm-remove',
  templateUrl: './object-type-confirm-remove.component.html',
  styleUrls: [],
})
export class ObjectTypeConfirmRemoveComponent implements OnInit {
  dialogContent: any;
  modal = true;

  constructor(
    @Inject(CLR_DIALOG_DATA) public data,
    public dialogRef: ClrDialogRef<ObjectTypeConfirmRemoveComponent>,
  ) {
    this.dialogContent = data.content;
  }

  ngOnInit(): void {}

  handleModalOpenChange(e) {
    this.modal = e;
  }

  handleRemoveObjectType() {
    alert('Object Type Removed' + this.dialogContent.objectId);
  }
}
