import { Injectable } from '@angular/core';
import jwt_decode from 'jwt-decode';
import dayjs from 'dayjs';
import { IUserInfo } from '../interfaces/user-info';
import { AppConfigService } from './app-config.service';
//import { IrolePermissionInfo } from '../interfaces/rolepermission-info';

const CACHE_ITEM_NAME = 'userInfo';
const CACHE_ITEM_ROLEPERMISSION = 'userRoles';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  userInfo: IUserInfo | null = null;
  tokenToLogout: string = '';
  userToLogout: string = '';
  userRoles: any = [];
  constructor(private globalConfig: AppConfigService) {
    // console.log('AuthService constructor');
    this.loadUserSessionFromCache();
    //   console.log('AuthService constructor - before');
    // try {
    //   this.loadUserSessionFromCache();
    //   console.log('AuthService constructor - after');
    // } catch (e) {
    //   console.error('ERROR calling loadUserSessionFromCache', e);
    // }
  }

  /**
   * @param data {any} This is an object, NOT STRING: { token, userInfo, rolePermission }
   * @param rememberMe {boolean}
   */

  public saveUserSessionToCache(data: any, rememberMe: boolean) {
    
    const { token, refreshToken, user } = data;
    if (!token || !user?._id) {
      throw new Error('Invalid login data');
    }

    const decoded: any = jwt_decode(token);

    this.userInfo = {
      userId: user._id,
      email: user.account_email,
      username: user.account_name,
      fullName: user.full_name,
      department: user.account_department,
      customerName: user.customer_name,
      name: user.full_name || user.account_name,
      token,
      refreshToken, // ✅ FIX
      tokenExp: decoded.exp,

      isAdmin: user.isAdmin,
      isSuperAdmin: user.isSuperAdmin,
      cameraIds: user.camera_id_arr,
      unit: user.unit,

      rememberMe,
      userData: user,
      status: 'ACTIVE',
      birthday: '',
    };

    this.setCache(rememberMe); // ✅ FIX
  }
  /**
   * @param newUserData {any} This is an object or array, NOT STRING
   */
  /**
   * @param newUserInfo {IUserInfo} All user infos get from DB:
   *
   * { userId, email, name, phoneNumber, orgId, birthday, roleIds, userData, status }
   */

  public updateUserInfoInCache(newUserInfo: IUserInfo, RolePerInfo: any) {
    console.log('newUserInfo', newUserInfo)
    if (!this.userInfo) return;
    this.userInfo = {
      ...this.userInfo,
      ...newUserInfo,
      token: this.userInfo.token,
      tokenExp: this.userInfo.tokenExp
    }
    this.setCache(true);
  }

  public clearCache() {
    this.userInfo =  null;
    // {
    //   userId: '',
    //   email: '',
    //   name: '',
    //   birthday: '',
    //   token: '',
    //   tokenExp: 0,
    //   userData: {},
    //   status: '',
    //   rememberMe: false,
    //   username: '',
    //   fullName: '',
    //   department: '',
    //   customerName: '',
    //   isAdmin: false,
    //   isSuperAdmin: false,
    //   cameraIds: [],
    //   unit: '',
    //   refreshToken: ''
    // };
    (this.globalConfig.isPersistentData ? localStorage : sessionStorage).removeItem(CACHE_ITEM_NAME);
    this.userRoles = null;
    (this.globalConfig.isPersistentData ? localStorage : sessionStorage).removeItem(CACHE_ITEM_ROLEPERMISSION);
  }

  public loadUserSessionFromCache() {
    const cachedUserInfo = localStorage.getItem(CACHE_ITEM_NAME) ?? sessionStorage.getItem(CACHE_ITEM_NAME);

    if (!cachedUserInfo) {
      this.userInfo = null;
      return;
    }

    try {
      const parsed: IUserInfo = JSON.parse(cachedUserInfo);
      if (!parsed.token || !parsed.tokenExp) {
        this.clearCache();
        return;
      }
      console.log('expired?', dayjs.unix(Number(this.userInfo?.tokenExp)).isBefore(dayjs())
      );
      if (dayjs.unix(Number(parsed.tokenExp)).isBefore(dayjs())) {
        this.clearCache();
        return;
      }

      this.userInfo = parsed;

      // OK → restore session
      this.userInfo = parsed;
      // console.log('load cache raw:', cachedUserInfo);
      // console.log('parsed:', this.userInfo);
      // console.log('tokenExp:', this.userInfo?.tokenExp);

      // console.log('rememberMe:', this.userInfo?.rememberMe);
    } catch {
      this.clearCache();
    }

  }

  private setCache(t: boolean) {
    // (this.globalConfig.isPersistentData ? localStorage : sessionStorage).setItem(CACHE_ITEM_NAME, JSON.stringify(this.userInfo));
    // (this.globalConfig.isPersistentData ? localStorage : sessionStorage).setItem(CACHE_ITEM_ROLEPERMISSION, JSON.stringify(this.userRoles));
    if (!this.userInfo) return;

    const storage = this.globalConfig.isPersistentData
      ? localStorage
      : sessionStorage;

    storage.setItem(CACHE_ITEM_NAME, JSON.stringify(this.userInfo));
    storage.setItem(CACHE_ITEM_ROLEPERMISSION, JSON.stringify(this.userRoles ?? []));
  }
}
