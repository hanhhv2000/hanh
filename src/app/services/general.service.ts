import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GeneralService {
  isLogin = false;
  userData
  APIUrl = 'http://10.70.123.6:8086/api/';
  //constructor(private router: Router) { }
  token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySUQiOiJzdXBlcjEiLCJpYXQiOjE2NTIxNzU1NDYsImV4cCI6MTY4MzczMzE0Nn0.x5jN3ddKIUSFKKb275KbMiHPidSX_hPqwSAH2bbm2Xs';
  logout() {
    // this.isLogin = false;
    // localStorage.removeItem('userData');
    // this.router.navigate(['/home'], { queryParams: { clearHistory: true } });
  }

  checkIfUserHasRightToThisRoute(routeToCheck) {
    console.log(routeToCheck)
    return true;
  }
  constructor() {

    // axios({
    //   method: 'get',
    //   url: 'http://10.70.123.6:8086/api/meta'

    // })
    //   .then(function (response) {
    //     console.log(response)
    //   });

  }
  // defaultTimeout = 10000

  // httpCall(url, header, body, method, token) {
  // if (this.generalService.userData != null) {
  // header['Authorization'] = 'Bearer ' + token;
  // // }
  // return new Promise((resolve, reject) => {
  //   //use angular http        
  //   if (method == 'get') {
  //     this.httpClient.get(url, { headers: header })
  //       .pipe(
  //         timeout(this.defaultTimeout),
  //         catchError(e => {
  //           return Promise.reject('TimeOut');;
  //         })
  //       )
  //       .subscribe(res => {
  //         let result = <any>res;
  //         console.log(result);
  //         resolve(res);
  //       }, (err) => {
  //         reject(err);
  //       });
  //   }
  //   else if (method == 'post') {
  //     this.httpClient.post(url, body, { headers: header })
  //       .pipe(
  //         timeout(this.defaultTimeout),
  //         catchError(e => {
  //           return Promise.reject('TimeOut');;
  //         })
  //       )
  //       .subscribe(res => {
  //         resolve(res);
  //       }, (err) => {
  //         reject(err);
  //       });
  //   }
  //   else if (method == 'patch') {
  //     this.httpClient.patch(url, body, { headers: header })
  //       .pipe(
  //         timeout(this.defaultTimeout),
  //         catchError(e => {
  //           return Promise.reject('TimeOut');;
  //         })
  //       )
  //       .subscribe(res => {
  //         console.log(res);
  //         resolve(res);
  //       }, (err) => {
  //         reject(err);
  //       });
  //   }
  //   else if (method == 'put') {
  //     this.httpClient.put(url, body, { headers: header })
  //       .pipe(
  //         timeout(this.defaultTimeout),
  //         catchError(e => {
  //           return Promise.reject('TimeOut');;
  //         })
  //       )
  //       .subscribe(res => {
  //         console.log(res);
  //         resolve(res);
  //       }, (err) => {
  //         reject(err);
  //       });
  //   }
  //   else if (method == 'delete') {
  //     this.httpClient.delete(url, { headers: header })
  //       .pipe(
  //         timeout(this.defaultTimeout),
  //         catchError(e => {
  //           return Promise.reject('TimeOut');;
  //         })
  //       )
  //       .subscribe(res => {
  //         console.log(res);
  //         resolve(res);
  //       }, (err) => {
  //         reject(err);
  //       });
  //   }
  // });
  // }


}
