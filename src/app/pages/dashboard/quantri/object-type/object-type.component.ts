import { Component, OnInit } from '@angular/core';
import Split from 'split.js';

@Component({
  selector: 'app-object-type',
  templateUrl: './object-type.component.html',
  styleUrls: ['./object-type.component.css'],
})
export class ObjectTypeComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {
    Split(['#object-type-left', '#object-type-right'], {
      sizes: [20, 80],
      minSize: [200, 900],
      gutterSize: 15,
      gutterAlign: 'end',
      cursor: 'col-resize',
    });
  }
}
