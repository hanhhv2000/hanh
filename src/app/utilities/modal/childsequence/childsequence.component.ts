import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-childsequence',
  templateUrl: './childsequence.component.html',
  styleUrls: ['./childsequence.component.css']
})
export class ChildsequenceComponent implements OnInit {
  @Input() item: any = [];
  @Output() messageChanged = new EventEmitter<any>();
  username: any = [];
  name: any = '';
  selected: any = [];
  constructor(private auth: AuthService) { }

  ngOnInit(): void {
    this.refresh_userInfor();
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

  }
  selectionChanged(value: any) {
    console.log(value);
    this.messageChanged.next(value);
  }

}
