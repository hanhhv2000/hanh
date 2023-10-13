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
  description: string;
  constructor(@Inject(CLR_DIALOG_DATA) public data, public dialogRef: ClrDialogRef<DieukhoanComponent>,) {
    this.content = data.content;
  }

  ngOnInit(): void {
    this.title = 'Điều khoản khách hàng';
    console.log('dsf', this.content.data);
    this.description = "abc";
  }

}
