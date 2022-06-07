import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-spinner',
  templateUrl: './spinner.component.html',
  styleUrls: ['./spinner.component.css']
})
export class SpinnerComponent implements OnInit {
  @Input() visible: boolean;

  constructor() {
    console.log('Spinner component constructor');
  }

  ngOnInit(): void {
    console.log('Spinner component init');
  }

}
