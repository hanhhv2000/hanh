import { Component, Inject, OnInit } from '@angular/core';
import { CLR_DIALOG_DATA } from 'clr-dialog';



@Component({
  selector: 'app-dialog-xoa-tuyenduong',
  templateUrl: './dialog-xoa-tuyenduong.component.html',
  styleUrls: ['./dialog-xoa-tuyenduong.component.css']
})
export class DialogXoaTuyenduongComponent implements OnInit {

  modal: boolean = true;
  content: any;


  constructor(@Inject(CLR_DIALOG_DATA) public data) { 
    this.content = data.content;

  }

  ngOnInit(): void {
  }

  onOk(){
    this.content.onOk();
  }

}
