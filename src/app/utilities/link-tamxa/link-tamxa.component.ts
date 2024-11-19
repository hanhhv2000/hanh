import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';


@Component({
  selector: 'app-link-tamxa',
  templateUrl: './link-tamxa.component.html',
  styleUrls: ['./link-tamxa.component.css']
})
export class LinkTamxaComponent implements OnInit {

  

  constructor(public sanitizer: DomSanitizer) { }

  modal = true;
  urlSafe: SafeResourceUrl;
  url: string = 'http://10.70.39.41:81/app/dashboard';

  ngOnInit(): void {

    this.urlSafe = this.sanitizer.bypassSecurityTrustResourceUrl(this.url);
  }

  onChangeX(e) {
    this.modal = e;
  }

}
