import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { GeneralService } from './general.service';
import { timeout, catchError } from 'rxjs/operators';
import { ShareData } from '../pages/share-data';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiservicesService {

  apiLists = {
    verifyotp: '/api/auth/verify-otp',
    login: '/api/auth/login',
    logout: '/api/auth/logout',

  }
  APIUrl = 'http://10.70.123.6:8086/api/';

  //   sharedData: ShareData  = {
  //     cols: 0,
  //     rows:0,
  //     dashboard:[], 
  //     playerConfig:[]
  //  }


  // private detailSource = new BehaviorSubject<ShareData>(this.sharedData);
  // currentDetail = this.detailSource.asObservable();


  constructor(private httpClient: HttpClient, private router: Router, private generalService: GeneralService) {
  }
  // changeDetail(sharedData: ShareData) {
  //   this.detailSource.next(sharedData);
  // }
  defaultTimeout = 10000
  httpCall(url, header, body, method) {
    if (this.generalService.userData != null) {
      header['Authorization'] = 'Bearer ' + this.generalService.userData.token;
    }
    return new Promise((resolve, reject) => {
      //use angular http        
      if (method == 'get') {
        this.httpClient.get(url, { headers: header })
          .pipe(
            timeout(this.defaultTimeout),
            catchError(e => {
              return Promise.reject('TimeOut');;
            })
          )
          .subscribe(res => {
            let result = <any>res;
            console.log(result);
            resolve(res);
          }, (err) => {
            reject(err);
          });
      }
      else if (method == 'post') {
        this.httpClient.post(url, body, { headers: header })
          .pipe(
            timeout(this.defaultTimeout),
            catchError(e => {
              return Promise.reject('TimeOut');;
            })
          )
          .subscribe(res => {
            resolve(res);
          }, (err) => {
            reject(err);
          });
      }
      else if (method == 'patch') {
        this.httpClient.patch(url, body, { headers: header })
          .pipe(
            timeout(this.defaultTimeout),
            catchError(e => {
              return Promise.reject('TimeOut');;
            })
          )
          .subscribe(res => {
            console.log(res);
            resolve(res);
          }, (err) => {
            reject(err);
          });
      }
      else if (method == 'put') {
        this.httpClient.put(url, body, { headers: header })
          .pipe(
            timeout(this.defaultTimeout),
            catchError(e => {
              return Promise.reject('TimeOut');;
            })
          )
          .subscribe(res => {
            console.log(res);
            resolve(res);
          }, (err) => {
            reject(err);
          });
      }
      else if (method == 'delete') {
        this.httpClient.delete(url, { headers: header })
          .pipe(
            timeout(this.defaultTimeout),
            catchError(e => {
              return Promise.reject('TimeOut');;
            })
          )
          .subscribe(res => {
            console.log(res);
            resolve(res);
          }, (err) => {
            reject(err);
          });
      }
    });
  }


}
