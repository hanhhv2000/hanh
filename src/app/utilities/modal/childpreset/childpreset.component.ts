import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-childpreset',
  templateUrl: './childpreset.component.html',
  styleUrls: ['./childpreset.component.css']
})
export class ChildpresetComponent implements OnInit {
  @Input() item: any = [];
  @Output() messageChanged = new EventEmitter<any>();
  username: any = [];
  name: any = '';
  selected: any = [];
  constructor(private auth: AuthService) {
  }

  ngOnInit(): void {
    this.refresh_userInfor();
  }
  ngAfterViewInit() {
    this.messageChanged.next(this.selected);
  }
  refresh_userInfor() {
    this.username = [];
    let data: any = this.auth.userInfo.userData;
    if (data['data'] !== undefined) {
      for (let i = 0; i < data['data'].length; i++) {
        this.username.push(data['data'][i]);
      }
    }
    this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
     }
  selectionChanged(value: any) {
    this.messageChanged.next(value);
  }
}
