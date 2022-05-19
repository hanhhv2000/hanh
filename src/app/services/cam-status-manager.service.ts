import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
declare var io:any
@Injectable({
  providedIn: 'root'
})
export class CamStatusManagerService {

  socketEvent = new Subject();
  socket
  socketStatus = 0;
  listOfCurrentCCID = []
  constructor() {    
  }

  startSocket()
  {
    let self=this;
    this.socket = io('http://10.70.123.61:8770/camera_status');
    this.socket.on("connect", () => {
        console.log('Socket Connected with ID: ' + this.socket.id);
        this.socketStatus = 1;
    });
    this.socket.on('response', function (data) {
      if(self.listOfCurrentCCID.length>0 && self.listOfCurrentCCID.includes(data.key))
      {
        //check to see if the current list of ccid matchs the data recieved
        self.socketEvent.next(data);
      }
    });
    this.socket.io.on("close", () =>{
      console.log('Socket has been closed');
      this.socketStatus = 0;
    });
    this.socket.io.on("error", () =>{
      console.log('Socket has failed to connect');
      this.socketStatus = 0;
    });
  } 
}
