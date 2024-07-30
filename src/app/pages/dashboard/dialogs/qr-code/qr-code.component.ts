import { Component, Inject, OnInit } from '@angular/core';
import { CLR_DIALOG_DATA } from 'clr-dialog';
declare var QRCode: any;


@Component({
  selector: 'app-qr-code',
  templateUrl: './qr-code.component.html',
  styleUrls: ['./qr-code.component.css']
})
export class QrCodeComponent implements OnInit {
  modal: boolean = true; title: string;
  content: any;


  constructor(@Inject(CLR_DIALOG_DATA) public data) {
    console.log('data ', data);
    this.content = data;
  }

  ngOnInit(): void {


    setTimeout(() => {
      console.log('this.content.url ', this.content.url);
      var qrcode = new QRCode(document.getElementById("qrcode"), {
        text: this.content.url,
        width: 400,
        height: 400,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
      });
    }, 1000);

    

    // console.log('qrcode ', qrcode)
  }

  genQrCode() {
    console.log('genQrCode ');

    setTimeout

    var qrcode = new QRCode(document.getElementById("qrcode"), {
      text: "http://jindo.dev.naver.com/collie",
      width: 128,
      height: 128,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });

  }

}
