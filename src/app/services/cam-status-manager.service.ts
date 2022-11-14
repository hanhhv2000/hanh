import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
declare var io: any
@Injectable({
  providedIn: 'root'
})
export class CamStatusManagerService {

  socketEventWithFilter = new Subject();
  socketEventWithNoFilter = new Subject();
  socket
  socketStatus = 0;
  listOfCurrentCCID = []
  queueOfRestartingCCID = []
  queueInterval = 5000
  queueLoop = null
  constructor() {
  }

  startSocket() {
    let self = this;
    this.socket = io('http://10.70.123.101:8770/camera_status');
    // this.socket = io('http://10.70.123.61:8770/camera_status');
    this.socket.on("connect", () => {
      console.log('Socket Connected with ID: ' + this.socket.id);
      this.socketStatus = 1;
      this.queuingOperation();
    });
    this.socket.on('response', function (data) {
      self.socketEventWithNoFilter.next(data);
      if (self.listOfCurrentCCID.length > 0 && self.listOfCurrentCCID.includes(data.key)) {
        //check to see if the current list of ccid matchs the data recieved
        try {
          let service = data.value[`${data.service.toLowerCase()}`]
          if (service.enable == 1 && service.status == 1)
            self.queueOfRestartingCCID.push(data);
          else {
            self.socketEventWithFilter.next(data);
            self.removeFromQueue(data.key);
          }
        } catch (error) {
          console.log(error);
        }
      }
    });
    this.socket.io.on("close", () => {
      console.log('Socket has been closed');
      this.socketStatus = 0;
      if (this.queueLoop != null) {
        clearInterval(this.queueLoop);
        this.queueLoop = null;
      }
    });
    this.socket.io.on("error", () => {
      console.log('Socket has failed to connect');
      this.socketStatus = 0;
      if (this.queueLoop != null) {
        clearInterval(this.queueLoop);
        this.queueLoop = null;
      }
    });
  }

  removeFromQueue(key) {
    for (let i = 0; i < this.queueOfRestartingCCID.length; ++i) {
      if (key == this.queueOfRestartingCCID[i].key) {
        this.queueOfRestartingCCID = this.queueOfRestartingCCID.splice(i, 1);
        break;
      }
    }
  }

  queuingOperation() {
    this.queueLoop = setInterval(() => {
      if (this.queueOfRestartingCCID.length > 0) {
        this.socketEventWithFilter.next(this.queueOfRestartingCCID[0]);
        this.queueOfRestartingCCID.shift();
      }
    }, this.queueInterval);
  }
}
