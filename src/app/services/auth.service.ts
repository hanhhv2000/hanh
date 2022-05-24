import { Injectable } from '@angular/core';

import jwt_decode from 'jwt-decode';
import * as dayjs from 'dayjs';

import { IUserInfo } from '../interfaces/user-info';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  userInfo: IUserInfo = null;
  tokenToLogout: string = null;
  userToLogout: string = null;

  constructor() {
    console.log('Auth service .ctor');
    this.loadUserSessionFromCache();
  }

  /**
   * @param data {any} This is an object, NOT STRING: { token, userInfo, rolePermission }
   * @param rememberMe {boolean}
   */
  public saveUserSessionToCache(data: any, rememberMe: boolean) {
    const { token, userInfo, rolePermission } = data;
    const decodedToken: any = jwt_decode(token);
    const {
      userId,
      email,
      name,
      phoneNumber,
      orgId,
      userData,
      birthday,
      status,
    } = userInfo;

    this.userInfo = {
      userId,
      email,
      name,
      phoneNumber,
      orgId,
      birthday,
      token,
      tokenExp: decodedToken.exp,
      roleIds: [...new Set<string>(rolePermission.map((rp: any) => rp.roleId))],
      userData,
      status,
      rememberMe,
    };

    localStorage.setItem('userInfo', JSON.stringify(this.userInfo));
  }

  /**
   * @param newUserData {any} This is an object or array, NOT STRING
   */
  public replaceUserDataInCache(newUserData: any) {
    this.userInfo.userData = newUserData;
    localStorage.setItem('userInfo', JSON.stringify(this.userInfo));
  }

  private loadUserSessionFromCache() {
    const cachedUserInfo = localStorage.getItem('userInfo');

    if (cachedUserInfo) {
      try {
        this.userInfo = JSON.parse(cachedUserInfo);

        const tokenExp = this.userInfo.tokenExp || 0;
        const tokenIsExpired = dayjs(tokenExp * 1000).isBefore(dayjs());

        if (tokenIsExpired) {
          this.clearCache();
        } else if (this.userInfo.rememberMe === false) { // I didn't want to be remembered
          this.tokenToLogout = this.userInfo.token;
          this.userToLogout = this.userInfo.userId;
          this.clearCache();
        }
      } catch {
        this.clearCache();
      }
    }
  }

  private clearCache() {
    this.userInfo = null;
    localStorage.removeItem('userInfo');
  }
}
