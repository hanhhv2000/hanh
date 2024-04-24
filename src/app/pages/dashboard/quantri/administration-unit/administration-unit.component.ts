import { Component, OnInit } from '@angular/core';
import Split from 'split.js';

@Component({
  selector: 'app-administration-unit',
  templateUrl: './administration-unit.component.html',
  styleUrls: ['./administration-unit.component.css'],
})
export class AdministrationUnitComponent implements OnInit {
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
