import { Injectable } from '@angular/core';

import jwt_decode from 'jwt-decode';
import * as dayjs from 'dayjs';

import { IUserInfo } from '../interfaces/user-info';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  userInfo: IUserInfo;

  constructor() {
    this.loadSavedUserData();
  }

  public cacheUserInfo(data: any) {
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
    };

    localStorage.setItem('userInfo', JSON.stringify(this.userInfo));
  }

  public cacheUserData(userData: string) {
    this.userInfo.userData = userData;
    localStorage.setItem('userInfo', JSON.stringify(this.userInfo));
  }

  private loadSavedUserData() {
    const userInfo = localStorage.getItem('userInfo');

    if (userInfo) {
      try {
        this.userInfo = JSON.parse(userInfo);

        // Clear user data if token expired
        if (!this.userInfo.tokenExp || dayjs(this.userInfo.tokenExp * 1000).isBefore(dayjs())) {
          this.userInfo = null;
          localStorage.removeItem('userInfo');
        }
      } catch {
        this.userInfo = null;
      }
    }
  }
}
