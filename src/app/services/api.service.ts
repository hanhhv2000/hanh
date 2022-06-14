import { Injectable } from '@angular/core';
import axios from 'axios';
import { sha256 } from 'js-sha256';

import { AppConfigService } from './app-config.service';
import { AuthService } from './auth.service';

const DEFAULT_REQUEST_TIMEOUT = 20000; // 20 seconds

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private axiosCaller: any;

  private authUrls = {
    login: '/auth/login',
    logout: '/auth/logout',
    resetPassword: '/auth/user/{1}/reset-password',
    verifyOtp: '/auth/verify-otp',
  };

  private cameraUrls = {
    common: '/cameras',
    getAllWithoutServicesStatus: '/cameras/all',
    getStatus: '/cameras/status',
  };

  private favoriteUrls = {
    common: '/favorite',
    commonById: '/favorite/{1}',
    getAll: '/favorites',
  };

  private metaUrls = {
    common: '/meta',
    commonById: '/meta/{1}',
  };

  private roleUrls = {
    common: '/auth/role',
    getAll: '/auth/roles',
    getAllWithPermissions: '/auth/roles/permissions',
    assignPermissionsToRole: '/auth/role/{1}/permissions',
    removePermissionFromRole: '/auth/role/{1}/permission/{2}',
  };

  private sequenceUrls = {
    common: '/sequence',
    commonById: '/sequence/{1}',
    getAll: '/sequences',
  };

  private userUrls = {
    common: '/auth/user',
    commonWithUsername: '/auth/user/{1}',
    getAll: '/auth/users',
    changePassword: '/auth/user/{1}/password',
    changeOrganization: '/auth/user/{1}/organization/{2}',
    assignOrRemoveOneRoleToUser: '/auth/user/{1}/role/{2}',
    assignMultipleRolesToUser: '/auth/user/{1}/roles',
  };

  constructor(
    private appConfig: AppConfigService,
    private auth: AuthService
  ) {
    console.log('Api service constructor');
    this.axiosCaller = axios.create({
      baseURL: this.appConfig.apiEndPoint,
      headers: {
        'content-type': 'application/json; charset=utf-8',
      },
      timeout: DEFAULT_REQUEST_TIMEOUT,
    });
  }

  // ---------------------------------------- AUTH APIS ----------------------------------------

  public async login(username: string, password: string) {
    const data = {
      username,
      password: sha256(password),
    };

    const result = await this.post(this.authUrls.login, data, '');

    return result.data;
  }

  public async verifyOtp(username: string, otp: string) {
    const data = {
      username,
      otp,
    };

    const result = await this.post(this.authUrls.verifyOtp, data, '');

    return result.data;
  }

  public async logout(username: string, token: string = null) {
    let result;

    if (token) {
    } else {
      result = await this.post(this.authUrls.logout, { username });
    }

    return result.data;
  }

  public async resetPassword(username: string) {
    const url = this.generateUrlWithParams(this.authUrls.resetPassword, username);
    const result = await this.post(url, null, '');

    return result.data;
  }

  // ---------------------------------------- CAMERA APIS ----------------------------------------

  public async getAllCameras(asTree: boolean) {
    const query = {
      orgId: this.auth.userInfo.orgId,
      tree: asTree ? 1 : undefined,
    };
    const result = await this.get(this.cameraUrls.common, query);

    return result.data;
  }

  public async getAllCamerasWithoutServicesStatus() {
    const query = {
      orgId: this.auth.userInfo.orgId,
    };
    const result = await this.get(this.cameraUrls.getAllWithoutServicesStatus, query);

    return result.data;
  }

  public async getStatusOfAllCameras() {
    const query = {
      orgId: this.auth.userInfo.orgId,
    };
    const result = await this.get(this.cameraUrls.getStatus, query);

    return result.data;
  }

  // ---------------------------------------- FAVORITE APIS ----------------------------------------

  public async createUpdateFavorite(
    favoriteId: string,
    favoriteName: string,
    dashboard: string,
    playerConfig: string,
    maxCols: number,
    maxRows: number,
    status: number,
  ) {
    const data = {
      favoriteId,
      favoriteName,
      dashboard,
      playerConfig,
      maxCols,
      maxRows,
      status,
    };
    const result = await this.post(this.favoriteUrls.common, data);

    return result.data;
  }

  public async getAllFavorites() {
    const result = await this.get(this.favoriteUrls.getAll);

    return result.data;
  }

  public async deleteFavorite(favoriteId: string) {
    const url = this.generateUrlWithParams(this.favoriteUrls.commonById, favoriteId);
    const result = await this.delete(url);

    return result.data;
  }

  // ---------------------------------------- META APIS ----------------------------------------

  public async createMeta(metaId: string, metaValue: string) {
    const data = {
      metaId,
      metaValue,
    };
    const result = await this.post(this.metaUrls.common, data);

    return result.data;
  }

  public async getAllMeta() {
    const result = await this.get(this.metaUrls.common);

    return result.data;
  }

  public async getMetaById(metaId: string) {
    const url = this.generateUrlWithParams(this.metaUrls.commonById, metaId);
    const result = await this.get(url);

    return result.data;
  }

  public async deleteMeta(metaId: string) {
    const url = this.generateUrlWithParams(this.metaUrls.commonById, metaId);
    const result = await this.delete(url);

    return result.data;
  }

  // ---------------------------------------- ROLE APIS ----------------------------------------

  public async createRole(
    roleId: string,
    roleDescription: string,
    isDefault: boolean,
    permissionIds: string[]
  ) {
    const data = {
      roleId,
      roleDescription,
      isDefault,
      permissionIds,
    };
    const result = await this.post(this.roleUrls.common, data);

    return result.data;
  }

  public async getAllRoles(isTree: boolean) {
    const query = {
      tree: +isTree,
    };
    const result = await this.get(this.roleUrls.getAll, query);

    return result.data;
  }

  // ---------------------------------------- SEQUENCE APIS ----------------------------------------

  public async createUpdateSequence(
    sequenceId: string,
    sequenceName: string,
    presets: string,
    note: string,
    time: number,
    favoriteList: string[],
  ) {
    const data = {
      sequenceId,
      sequenceName,
      presets,
      note,
      time,
      favoriteList,
    };
    const result = await this.post(this.sequenceUrls.common, data);

    return result.data;
  }

  public async getAllSequences() {
    const result = await this.get(this.sequenceUrls.getAll);

    return result.data;
  }

  public async deleteSequence(sequenceId: string) {
    const url = this.generateUrlWithParams(this.sequenceUrls.commonById, sequenceId);
    const result = await this.delete(url);

    return result.data;
  }

  // ---------------------------------------- USER APIS ----------------------------------------

  public async createOrUpdateUser(
    username: string,
    name: string,
    phoneNumber: string,
    email: string,
    orgId: string,
    roleIds: string[],
    birthday: string,
    userData: string,
    status: string,
  ) {
    const data = {
      username,
      name,
      phoneNumber,
      email,
      orgId,
      roleIds,
      birthday,
      userData,
      status,
    };
    const result = await this.post(this.userUrls.common, data);

    return result.data;
  }

  public async getUserByUsername(username: string) {
    const url = this.generateUrlWithParams(this.userUrls.commonWithUsername, username);
    const result = await this.get(url);

    return result.data;
  }

  // ---------------------------------------- PRIVATE REGION ----------------------------------------

  /**
   * @param url {string}
   * @param query {any} { key1: value1, key2: value2, ... }
   * @returns Response body.
   */
  private async get(url: string, query: any = null) {
    if (query) {
      url += this.generateQueryString(query);
    }

    return await this.axiosCaller.get(url, this.getBearerHeader());
  }

  /**
   * @param url {string}
   * @param data {any} { key1: value1, key2: value2, ... }
   * @param needToken {boolean} Send bearer token along with the request? Default: true
   * @returns Response body.
   */
  private async post(url: string, data: any, token: string = null) {
    return await this.axiosCaller.post(url, data, this.getBearerHeader(token));
  }

  /**
   * @param url {string}
   * @param data {any} { key1: value1, key2: value2, ... }
   * @returns Response body.
   */
  private async put(url: string, data: any) {
    return await this.axiosCaller.put(url, data, this.getBearerHeader());
  }

  /**
   * @param url {string}
   * @param query {any} { key1: value1, key2: value2, ... }
   * @returns Response body.
   */
  private async delete(url: string, query: any = null) {
    if (query) {
      url += this.generateQueryString(query);
    }

    return await this.axiosCaller.delete(url, this.getBearerHeader());
  }

  /**
   * Generate axios headers' config.
   *
   * @param token {string}
   * @returns Axios headers' config if token is not passed or passed as a not empty string.
   * Otherwise, an empty string token mean no header config.
   */
  private getBearerHeader(token: string = null) {
    if (token === '') {
      return undefined;
    }

    return {
      headers: {
        authorization: `Bearer ${token || this.auth.userInfo.token}`,
      }
    };
  }

  /**
   * @param query {any} { key1: value1, key2: value2, ... }
   * @returns Query string
   */
  private generateQueryString(query: any): string {
    const queryArr = [];

    for (const key of Object.keys(query)) {
      if (query[key] !== undefined && query[key] !== null && query[key].toString().trim() !== '') {
        queryArr.push(`${key}=${encodeURIComponent(query[key].toString())}`);
      }
    }

    return '?' + queryArr.join('&');
  }

  /**
   * 1st placeholder in the url will be replaced by the 1st param, 2nd with 2nd, and so on...
   *
   * @param url {string} Url with placeholders: {1}, {2}, ...
   * @param params {any[]}
   * @returns Parameterized url
   */
  private generateUrlWithParams(url: string, ...params: any[]) {
    for (let i = 0; i < params.length; i++) {
      const regExp = new RegExp(`\\{${i + 1}\\}`);
      url = url.replace(regExp, encodeURIComponent(params[i].toString()));
    }

    return url;
  }
}
