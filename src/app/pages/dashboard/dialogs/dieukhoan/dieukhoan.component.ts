import { Component, Inject, OnInit } from '@angular/core';
import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';

@Component({
  selector: 'app-dieukhoan',
  templateUrl: './dieukhoan.component.html',
  styleUrls: ['./dieukhoan.component.css']
})
export class DieukhoanComponent implements OnInit {
  modal: boolean = true;
  ten: string;
  title: string;
  content: any;
  constructor(@Inject(CLR_DIALOG_DATA) public data, public dialogRef: ClrDialogRef<DieukhoanComponent>,) {
    this.content = data.content;
  }

  ngOnInit(): void {
    this.title = 'xem';
    console.log(this.content.data);
  }

}
