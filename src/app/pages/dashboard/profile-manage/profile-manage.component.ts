import { Component, OnInit } from '@angular/core';
import Split from 'split.js';

@Component({
  selector: 'app-profile-manage',
  templateUrl: './profile-manage.component.html',
  styleUrls: ['./profile-manage.component.css'],
})
export class ProfileManageComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {
    Split(['#left', '#right'], {
      sizes: [20, 80],
      minSize: [200, 900],
      gutterSize: 15,
      gutterAlign: 'end',
      cursor: 'col-resize',
    });
  }
}
