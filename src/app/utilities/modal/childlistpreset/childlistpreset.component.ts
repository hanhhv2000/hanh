import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-childlistpreset',
  templateUrl: './childlistpreset.component.html',
  styleUrls: ['./childlistpreset.component.css']
})
export class ChildlistpresetComponent implements OnInit {
  @Input() item: any = [];
  @Output() messageChanged = new EventEmitter<any>();
  username: any = [];
  name: any = '';
  selected: any = [];
  constructor(private auth: AuthService) {
    //  this.messageChanged = new EventEmitter<any>();
  }

  ngOnInit(): void {
    this.refresh_userInfor();
  }
  ngAfterViewInit() {
    this.messageChanged.next(this.selected);
    // console.log(this.selected);
  }
  refresh_userInfor() {
    this.username = [];
    let data: any = this.auth.userInfo.userData;
    //console.log(data.userData);
    if (data['data'] !== undefined) {
      for (let i = 0; i < data['data'].length; i++) {
        this.username.push(data['data'][i]);
      }
    }
    this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
    // console.log(this.username);
    // setTimeout(() => {
    //   this.refreshbutton();
    // }, 200);

  }
  selectionChanged(value: any) {
    // console.log(value);
    this.messageChanged.next(value);
  }

}
