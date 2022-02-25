import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  

 
  ngOnInit() { }
  
  
  constructor() {   
  }

  // public open(evt, link) {
  //   evt.preventDefault();
  //   window.nw.Shell.openExternal(link.url);
  // }

  // public openDevTools(evt) {
  //   evt.preventDefault();
  //   window.nw.Window.get().showDevTools();
  // }
}
