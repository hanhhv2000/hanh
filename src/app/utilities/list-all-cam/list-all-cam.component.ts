import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-list-all-cam',
  templateUrl: './list-all-cam.component.html',
  styleUrls: ['./list-all-cam.component.css']
})
export class ListAllCamComponent implements OnInit {
  camList: any = [];
  constructor(private api: ApiService) { }

  async ngOnInit() {
    this.camList = await this.api.getAllCameras(false);
    this.camList = this.camList.data;
    //  console.log(this.camList);
  }
  onDrag(ev, item) {
    ev.dataTransfer.setData("item", JSON.stringify(item));
    ev.dataTransfer.effectAllowed = "copyMove";
    //console.log(ev, item);
  }
}
