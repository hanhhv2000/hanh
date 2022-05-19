import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';
import axios from 'axios';
//import { json } from 'stream/consumers';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  apiLists = {
    verifyotp: '/api/auth/verify-otp',
    login: '/api/auth/login',
    logout: '/api/auth/logout',
    camToOrg: '/api/cameras/all?orgId=superorg',
    camUrl: '/api/cameras/status?orgId=superorg',
    tao_Layout: '/api/auth/user',
    get_username: '/api/auth/user/super1'
  }


  APIUrl = 'http://10.70.123.6:8086';

  constructor(private generalService: GeneralService) {
  }
  defaultTimeout = 20000
  httpCall(url, header, body, method) {
    // if (this.generalService.userData != null) {
    //   header['Authorization'] = 'Bearer ' + this.generalService.userData.token;
    // }
    header['Authorization'] = 'Bearer ' + this.generalService.token;
    header['Content-Type'] = 'application/json ; charset=utf-8 '; // + this.generalService.token;
    return new Promise((resolve, reject) => {
      let config = {
        headers: header,
        timeout: this.defaultTimeout,
      }
      if (method == 'get') {
        axios.get(url, config)
          .then(function (response) {
            resolve(response.data.data);
            //  console.log(response);
          })
          .catch(function (error) {
            reject(error)
          })
      }
      else if (method == 'post') {
        axios.post(url, body, config)
          .then(function (response) {
            resolve(response.data.data);
            //   console.log(response);
          })
          .catch(function (error) {
            reject(error)
          })
      }
      else if (method == 'patch') {
        axios.patch(url, body, config)
          .then(function (response) {
            resolve(response.data.data);
          })
          .catch(function (error) {
            reject(error)
          })
      }
      else if (method == 'put') {
        axios.put(url, body, config)
          .then(function (response) {
            resolve(response.data.data);
          })
          .catch(function (error) {
            reject(error)
          })
      }
      else if (method == 'delete') {
        axios.delete(url, config)
          .then(function (response) {
            resolve(response.data.data);
          })
          .catch(function (error) {
            reject(error)
          })
      }
    });
  }

}
