import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
declare var window: any
@Injectable({
  providedIn: 'root'
})
export class CamStatusManagerService {

  socketEventWithFilter = new Subject();
  socketEventWithNoFilter = new Subject();
  socketStatus = 0;
  listOfCurrentCCID = []
  queueOfRestartingCCID = []
  queueInterval = 5000
  queueLoop = null
  constructor() {
  }

  startSocket() {
    let self = this;

    window.socket_worker.postMessage({
      'action': 'startSocket'
    })
    window.socket_worker.onmessage = function (event) {
      console.log(event.data)
      switch (event.data.action) {
        case 'response':
          self.socketEventWithNoFilter.next(event.data.data);
          if (self.listOfCurrentCCID.length > 0 && self.listOfCurrentCCID.includes(event.data.data.key)) {
            //check to see if the current list of ccid matchs the data recieved
            try {
              let service = event.data.data.value[`${event.data.data.service.toLowerCase()}`]
              if (service.enable == 1 && service.status == 1)
                self.queueOfRestartingCCID.push(event.data.data);
              else {
                self.socketEventWithFilter.next(event.data.data);
                self.removeFromQueue(event.data.data.key);
              }
            } catch (error) {
              console.log(error);
            }
          }
          break;
        case 'close':
          console.log('Socket has been closed');
          self.socketStatus = 0;
          if (self.queueLoop != null) {
            clearInterval(self.queueLoop);
            self.queueLoop = null;
          }
          break;
        case 'error':
          console.log('Socket has failed to connect');
          self.socketStatus = 0;
          if (self.queueLoop != null) {
            clearInterval(self.queueLoop);
            self.queueLoop = null;
          }
          break;
        case 'connect':
          console.log('Socket Connected with ID: ' + event.data.data);
          self.socketStatus = 1;
          self.queuingOperation();
          break;
        default:
          break;
      }
    };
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
