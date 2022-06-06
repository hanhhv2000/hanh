import { Injectable } from '@angular/core';

import jwt_decode from 'jwt-decode';
import * as dayjs from 'dayjs';

import { IUserInfo } from '../interfaces/user-info';

const CACHE_ITEM_NAME = 'userInfo';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  userInfo: IUserInfo = null;
  tokenToLogout: string = null;
  userToLogout: string = null;

  constructor() {
    console.log('Auth service constructor');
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

    this.setCache();
  }

  /**
   * @param newUserData {any} This is an object or array, NOT STRING
   */
  public replaceUserDataInCache(newUserData: any) {
    this.userInfo.userData = newUserData;
    this.setCache();
  }

  /**
   * @param newUserInfo {IUserInfo} All user infos get from DB:
   *
   * { userId, email, name, phoneNumber, orgId, birthday, roleIds, userData, status }
   */
  public updateUserInfoInCache(newUserInfo: IUserInfo) {
    this.userInfo = {
      userId: this.userInfo.userId,
      email: newUserInfo.email,
      name: newUserInfo.name,
      phoneNumber: newUserInfo.phoneNumber,
      orgId: newUserInfo.orgId,
      birthday: newUserInfo.birthday,
      token: this.userInfo.token,
      tokenExp: this.userInfo.tokenExp,
      roleIds: newUserInfo.roleIds,
      userData: newUserInfo.userData,
      status: newUserInfo.status,
      rememberMe: this.userInfo.rememberMe,
    };

    this.setCache();
  }

  private loadUserSessionFromCache() {
    const cachedUserInfo = localStorage.getItem(CACHE_ITEM_NAME);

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

  private setCache() {
    localStorage.setItem(CACHE_ITEM_NAME, JSON.stringify(this.userInfo));
  }

  private clearCache() {
    this.userInfo = null;
    localStorage.removeItem(CACHE_ITEM_NAME);
  }
}
