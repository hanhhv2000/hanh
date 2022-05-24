import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { IAppConfig } from '../interfaces/app-config';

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
    private httpClient: HttpClient,
  ) { }

  load(): Promise<any> {
    return new Promise(resolve => {
      this.httpClient.get<IAppConfig>('./app-config.json')
        .subscribe((data: IAppConfig) => {
          this.apiEndPoint = data.apiEndPoint;
          this.ptzWsEndpoint = data.ptzWsEndpoint;
          this.cameraStatusWsEndpoint = data.cameraStatusWsEndpoint;
          this.enableRestartHlsOnScheduler = data.enableRestartHlsOnScheduler;
          this.appTitle = data.appTitle;
          this.customerName = data.customerName;

          resolve(this);
        });
    });
  }
}
