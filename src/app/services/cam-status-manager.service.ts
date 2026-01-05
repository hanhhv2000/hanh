import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { AppConfigService } from './app-config.service';
declare var window: any
@Injectable({
  providedIn: 'root'
})
export class CamStatusManagerService {
  systemInfo = []
  socketEventWithFilter = new Subject();
  socketEventWithNoFilter = new Subject();
  socketSystemInfo = new Subject();
  socketStatus = 0;
  listOfCurrentCCID = []
  queueOfRestartingCCID = []
  queueInterval = 5000
  queueLoop = null
  constructor(private appConfigServ: AppConfigService) {
  }

  startSocket(token:any) {
    let self = this;
    // console.log(this.appConfigServ.cameraStatusWsEndpoint)
    this.appConfigServ.cameraStatusWsEndpoint.forEach(url => {
      setTimeout(() => {
        window.socket_worker.postMessage({
          'action': 'startSocket',
          'token': token,
          'url':url
        })
      }, 1000);
    });
    // window.socket_worker.postMessage({
    //   'action': 'socketURL',
    //   'url': this.appConfigServ.cameraStatusWsEndpoint
    // })
    // setTimeout(() => {
    //   window.socket_worker.postMessage({
    //     'action': 'startSocket',
    //     'token': token
    //   })
    // }, 1000);
    window.socket_worker.onmessage = function (event:any) {
      console.log('socket msg', event)
      switch (event) {
        case 'response':
           console.log('--------------------------------', event.data)

          if (event.data.data.service == 'SYNC-CAMERA-STATUS') {
            self.socketEventWithNoFilter.next(event.data);
          }
          else if (event.data.data.service == 'SYSTEM') {
            self.socketSystemInfo.next({
              ip: event.data.data.key,
              info: event.data.data.value.systemInfo
            })
          }
            // let foundServer = null
            // for (let i = 0; i < this.systemInfo.length; ++i) {
            //   if (this.systemInfo[i].ip == event.data.key) {
            //     foundServer = i; break;
            //   }
            // }
            // if (foundServer != null)
            //   this.systemInfo[foundServer].info = event.data.value.systemInfo
            // else
            //   this.systemInfo.push(
            //     {
            //       ip: event.data.key,
            //       info: event.data.value.systemInfo
            //     })
          // }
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
          // console.log('Socket Connected with ID: ' + event.data.data);
          self.socketStatus = 1;
          // self.queuingOperation();
          break;
        default:
          break;
      }
    };
  }

  // removeFromQueue(key:any) {
  //   for (let i = 0; i < this.queueOfRestartingCCID.length; ++i) {
  //     if (key == this.queueOfRestartingCCID[i].key) {
  //       this.queueOfRestartingCCID = this.queueOfRestartingCCID.splice(i, 1);
  //       break;
  //     }
  //   }
  // }
  // queuingOperation() {
  //   this.queueLoop = setInterval(() => {
  //     if (this.queueOfRestartingCCID.length > 0) {
  //       this.socketEventWithFilter.next(this.queueOfRestartingCCID[0]);
  //       this.queueOfRestartingCCID.shift();
  //     }
  //   }, this.queueInterval);
  // }
}

