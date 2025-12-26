import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dieukhoankhachhang',
  templateUrl: './dieukhoankhachhang.component.html',
  styleUrls: ['./dieukhoankhachhang.component.css']
})
export class DieukhoankhachhangComponent implements OnInit {
basic :boolean =false;
  constructor() { }

  ngOnInit(): void {
  }
 public open(){
    this.basic = true;
  }

}
