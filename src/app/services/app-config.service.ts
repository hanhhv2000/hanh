import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class AppConfigService {
  apiEndPoint: string;
  ptzWsEndpoint: string;
  cameraStatusWsEndpoint: string;
  enableRestartHlsOnScheduler: boolean;
  appTitle: string;
  customerName: string;

  constructor(
  ) { }

  load() {
    return new Promise((resolve,reject) => {
      const req = new XMLHttpRequest();
      req.open('GET', `assets/data/app-config.json`);
      req.onload = () => {
        let config = JSON.parse(req.response);
        console.log('Config from file: ', config);
        this.apiEndPoint = config.apiEndPoint;
        this.ptzWsEndpoint = config.ptzWsEndpoint;
        this.cameraStatusWsEndpoint = config.cameraStatusWsEndpoint;
        this.enableRestartHlsOnScheduler = config.enableRestartHlsOnScheduler;
        this.appTitle = config.appTitle;
        this.customerName = config.customerName;
        resolve(this);
      };
      req.send();
   })
   
  }
}
