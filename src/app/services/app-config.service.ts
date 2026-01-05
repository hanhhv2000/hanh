import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AppConfigService {
  apiEndPoint: string ='';
  ptzWsEndpoint: string='';
  cameraStatusWsEndpoint: string [] =[];
  enableRestartHlsOnScheduler: boolean=false;
  appTitle: string ='';
  customerName: string ='';
  primaryColor: string='';
  isProd: boolean=false;
  isApp: boolean =true;
  coreVer: number= 1.0;
  link: string='';
  isPersistentData: boolean=false;
  isCheckFirstTimeChangePass: boolean=false;
  adminApiEndPoint: string= '';
  
  load() {
    // console.log('aaaaaaaaaaaaaaaaa')
    return new Promise((resolve, reject) => {
      const req = new XMLHttpRequest();
      req.open('GET', `assets/data/app-config.json`);
      req.onload = () => {
        const config = JSON.parse(req.response);
        this.apiEndPoint = config.apiEndPoint;
        this.ptzWsEndpoint = config.ptzWsEndpoint;
        this.cameraStatusWsEndpoint = config.cameraStatusWsEndpoint;
        this.enableRestartHlsOnScheduler = config.enableRestartHlsOnScheduler;
        this.appTitle = config.appTitle;
        this.customerName = config.customerName;
        this.primaryColor = config.primaryColor;
        this.isProd = config.isProd;
        this.isApp = config.isApp;
        this.coreVer = config.coreVer;
        this.link = config.linkHLS;
        this.isPersistentData =
          config.isPersistentData != null ? config.isPersistentData : true;
        this.isCheckFirstTimeChangePass =
          config.isCheckFirstTimeChangePass != null
            ? config.isCheckFirstTimeChangePass
            : false;
        this.adminApiEndPoint = config.adminApiEndPoint;
        resolve(this);
      };
      req.send();
    });
  }
}
