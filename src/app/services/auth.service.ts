import { Injectable } from '@angular/core';
import jwt_decode from 'jwt-decode';
import * as dayjs from 'dayjs';
import { IUserInfo } from '../interfaces/user-info';
import { AppConfigService } from './app-config.service';
//import { IrolePermissionInfo } from '../interfaces/rolepermission-info';

const CACHE_ITEM_NAME = 'userInfo';
const CACHE_ITEM_ROLEPERMISSION = 'userRoles';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  userInfo: IUserInfo = null;
  tokenToLogout: string = null;
  userToLogout: string = null;
  userRoles: any = [];
  HOST_PORT = this.globalConfig.apiEndPoint;

  constructor(private globalConfig: AppConfigService) {
    this.loadUserSessionFromCache();
  }

  /**
   * @param data {any} This is an object, NOT STRING: { token, userInfo, rolePermission }
   * @param rememberMe {boolean}
   */
  // public saveUserSessionToCache(data: any, rememberMe: boolean) {
  //   const { token, userInfo, rolePermission } = data;
  //   const decodedToken: any = jwt_decode(token);
  //   const {
  //     userId,
  //     email,
  //     name,
  //     phoneNumber,
  //     orgId,
  //     userData,
  //     birthday,
  //     status,
  //   } = userInfo;

  //   this.userInfo = {
  //     userId,
  //     email,
  //     name,
  //     phoneNumber,
  //     orgId,
  //     birthday,
  //     token,
  //     tokenExp: decodedToken.exp,
  //     // roleIds: [...new Set<string>(rolePermission.map((rp: any) => rp.roleId))],
  //     userData,
  //     status,
  //     rememberMe,
  //   };
  //   this.userRoles = rolePermission.slice();

  //   this.setCache();
  // }
  public saveUserSessionToCache(data: any, rememberMe: boolean) {
    console.log('data', data)
    const { token, refreshToken, user } = data;

    // Giải mã JWT token nếu cần kiểm tra exp
    const decoded: any = jwt_decode(token);

    // Map lại dữ liệu user từ API mới
    this.userInfo = {
      userId: user._id,
      username: user.account_name,
      fullName: user.full_name,
      email: user.account_email,
      department: user.account_department,
      customerName: user.customer_name,
      isAdmin: user.isAdmin,
      isSuperAdmin: user.isSuperAdmin,
      cameraIds: user.camera_id_arr,
      unit: user.unit,
      token,
      refreshToken,
      tokenExp: decoded.exp,
      rememberMe,
    };

    // Lưu vào cache/localStorage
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

  public updateUserInfoInCache(newUserInfo: IUserInfo, RolePerInfo: any) {
    // this.userInfo = {
    //   userId: this.userInfo.userId,
    //   email: newUserInfo.email,
    //   name: newUserInfo.name,
    //   phoneNumber: newUserInfo.phoneNumber,
    //   orgId: newUserInfo.orgId,
    //   birthday: newUserInfo.birthday,
    //   token: this.userInfo.token,
    //   tokenExp: this.userInfo.tokenExp,
    //   userData: newUserInfo.userData,
    //   status: newUserInfo.status,

    //   rememberMe: this.userInfo.rememberMe,
    // };
    // this.userRoles = [];
    // this.userRoles = RolePerInfo.slice();
    // this.setCache();

    this.userInfo = {
      userId: this.userInfo.userId,                // Giữ nguyên ID cũ
      username: newUserInfo.username,          // Update tên đăng nhập
      fullName: newUserInfo.fullName,             // Update tên hiển thị
      email: newUserInfo.email,            // Update email
      department: newUserInfo.department,  // Update phòng ban
      customerName: newUserInfo.customerName,     // Update khách hàng
      isAdmin: newUserInfo.isAdmin,
      isSuperAdmin: newUserInfo.isSuperAdmin,
      // adminUnitId: newUserInfo.admin_unit_id,
      cameraIds: newUserInfo.cameraIds,
      // menu: newUserInfo.menu,
      refreshToken: newUserInfo.refreshToken,
      unit: newUserInfo.unit,

      // ⚠ Giữ token cũ nguyên
      token: this.userInfo.token,
      tokenExp: this.userInfo.tokenExp,

      rememberMe: this.userInfo.rememberMe

    }
    this.setCache();
  // /**
  // * @param newRolePerInfo
  // */
  // public updateRolePermissionInfoInCache(RolePerInfo :any) {
  //   this.userRoles = RolePerInfo.slice();

  //   this.setCache();
  //   //console.log(this.userRoles, newRolePerInfo);
  }

  public clearCache() {
    this.userInfo = null;
    (this.globalConfig.isPersistentData ? localStorage : sessionStorage).removeItem(CACHE_ITEM_NAME);
    this.userRoles = null;
    (this.globalConfig.isPersistentData ? localStorage : sessionStorage).removeItem(CACHE_ITEM_ROLEPERMISSION);
  }

  private loadUserSessionFromCache() {
    const cachedUserInfo = (this.globalConfig.isPersistentData ? localStorage : sessionStorage).getItem(CACHE_ITEM_NAME);
    const cachedRolesInfo = (this.globalConfig.isPersistentData ? localStorage : sessionStorage).getItem(CACHE_ITEM_ROLEPERMISSION);
    this.userRoles = JSON.parse(cachedRolesInfo);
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
    (this.globalConfig.isPersistentData ? localStorage : sessionStorage).setItem(CACHE_ITEM_NAME, JSON.stringify(this.userInfo));
    (this.globalConfig.isPersistentData ? localStorage : sessionStorage).setItem(CACHE_ITEM_ROLEPERMISSION, JSON.stringify(this.userRoles));
  }
}
