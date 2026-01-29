import { Injectable } from '@angular/core';
import axios, { AxiosInstance } from 'axios';
import { sha256 } from 'js-sha256';
// import { CameraInfo2, ICameraInfo } from '../interfaces/camera-info';
import { AppConfigService } from './app-config.service';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';
import { ShareDataService } from './share-data.service';
import * as XLSX from 'xlsx';
import { Workbook } from 'exceljs';
import * as fs from 'file-saver';


declare function calcMD5(msg: string): void;

const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
const EXCEL_EXTENSION = '.xlsx';
const DEFAULT_REQUEST_TIMEOUT = 40000; // 20 seconds



@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private axiosCaller!: AxiosInstance;
  mapUrl = 'https://nominatim.openstreetmap.org/reverse?format=jsonv2&';
  linkUrl = 'http://127.0.0.1:1111/send_mjpeg/{1}/@@@';

  constructor(
    private appConfig: AppConfigService,
    private auth: AuthService,
    private ser: ShareDataService,
    private router: Router,
    private globalConfig: AppConfigService
  ) {
    this.axiosCaller = axios.create({
      baseURL: this.appConfig.apiEndPoint,
      headers: {
        'content-type': 'application/json; charset=utf-8',
      },
      timeout: DEFAULT_REQUEST_TIMEOUT,
    });

  }

  get HOST_PORT(): string {
    return (this.globalConfig && this.globalConfig.apiEndPoint) ? this.globalConfig.apiEndPoint : '';
  }

  get HOST_ACCOUNT_AUTH(): string {
    return this.HOST_PORT + "/account/auth";
  }

  get HOST_API_ADMIN(): string {
    return this.HOST_PORT + "/admin/api";
  }

  get HOST_API_VMS(): string {
    return this.HOST_PORT + "/vms/api";
  }
  get HOST_API_ACCOUNT(): string {
    return this.HOST_PORT + "/account/api";
  }


  // ====================================================================
  private favoriteUrls = {
    common: '/favorite',
    commonById: '/favorite?id={1}',
    getAll: '/favorites',
  };

  private Urls_login_aicam = {
    getLogin: this.HOST_ACCOUNT_AUTH + '/login',
    getLogout: this.HOST_ACCOUNT_AUTH + '/logout',
    getDieukhoan: this.HOST_API_ACCOUNT + '/account/accept-terms',
    checkDieukhoan: this.HOST_API_ACCOUNT + '/account/{1}',
  };
  private cameraUrls_aicam = {
    commonTree: this.HOST_API_ADMIN + '/camera/getTree?show_demo=true&group=0,2',
    commonById: this.HOST_API_ADMIN + '/camera/{1}',
    getAll: this.HOST_API_ADMIN + '/camera/all?limit=1001',
    getStatus: '/cameras/status',
  };
  private presetUrls_aicam = {
    getPresetFromUserId: this.HOST_API_ADMIN + '/presets',
    getAllPreset: this.HOST_API_ADMIN + '/presets',
    commonById: this.HOST_API_ADMIN + '/preset',
    addPreset: this.HOST_API_ADMIN + "/preset/add",
    deletePreset: this.HOST_API_ADMIN + "/preset/delete",
    updatePreset: this.HOST_API_ADMIN + "/preset/update",
  };

private sequenceUrls_aicam = {
    getAllSequence: this.HOST_API_ADMIN + '/sequences',
    commonById: this.HOST_API_ADMIN + '/sequence',
    addSequence: this.HOST_API_ADMIN + "/sequence/add",
    deleteSequence: this.HOST_API_ADMIN + "/sequence/delete",
    updateSequence: this.HOST_API_ADMIN + "/sequence/update",
  };
  // =================================================================================
  public async getAllPreset(page: number, limit: number) {
    const query = {
      page: page,
      limit: limit,
    };
    const result = await this.get(this.presetUrls_aicam.getAllPreset, query);
    return result;
  }

  public async getPresetFromUserId(userId: string) {
    const query = {
      userId: userId
    };

    const result = await this.get(this.presetUrls_aicam.getPresetFromUserId, query);
    return result;
  }

  public async createPreset(
    presetName: string,
    dashboard: Array<any>,
    playerConfig: Array<any>,
    mCols: number,
    mRows: number,
  ) {
    const data = {
      presetName,
      dashboard,
      playerConfig,
      mCols,
      mRows,
    };
    const result = await this.post(this.presetUrls_aicam.addPreset, data);
    return result;
  }
  public async deletePreset(id: string) {
    const query = {
      _id: id
    };
    const result = await this.delete(this.presetUrls_aicam.deletePreset, query);
    return result.data;
  }
  public async updatePreset(
    id: string,
    presetName: string,
    dashboard: Array<any>,
    playerConfig: Array<any>,
    mCols: number,
    mRows: number,
  ) {
    const data = {
      presetName,
      dashboard,
      playerConfig,
      mCols,
      mRows,
    };
    const url = this.generateUrlWithParams(this.presetUrls_aicam.updatePreset, '');
    const result = await this.post(url + '?_id=' + id, data);
    return result.data;
  }

  // ---------------------------------------- AUTH_AICAM APIS ----------------------------------------

  public async login_aicam(username: string, password: string) {
    const data = {
      username,
      password: calcMD5(password),
    };
    const result = await this.post(this.Urls_login_aicam.getLogin, data, '');
    return result;
  }

  public async logout_aicam(id: string, ip: string = '') {
    let data = {
      _id: id,
      ip: this.HOST_PORT
    }
    const result = await this.post(this.Urls_login_aicam.getLogout, data);
    return result;
  }

  public async Dieukhoandichvu(dk: boolean) {
    let data = JSON.stringify({
      isAccept: dk
    })
     const result = await this.post(this.Urls_login_aicam.getDieukhoan, data);
     return result;
  }
  public async checkDieukhoandichvu(userId: string) {
    const url = this.generateUrlWithParams(this.Urls_login_aicam.checkDieukhoan, userId);
    const result = await this.get(url);
    return result;
  }



  // ---------------------------------------- CAMERA_AICAM APIS ----------------------------------------
  public async getAllCameras_aicam() {
    // const query = {
    //   orgId: this.auth.userInfo.orgId,
    //   tree: asTree ? 1 : undefined,
    // };
    let result = await this.get(this.cameraUrls_aicam.commonTree, '');
    return result;
  }

  public async getAllCameras_aicams() {
    // const query = {
    //   orgId: this.auth.userInfo.orgId,
    //   tree: asTree ? 1 : undefined,
    // };
    let result = await this.get(this.cameraUrls_aicam.getAll, '');
     return result;
  }


  public async getCameraById_aicam(cameraId: string) {
    const url = this.generateUrlWithParams(this.cameraUrls_aicam.commonById, cameraId);
    const result = await this.get(url);
    return result;
  }

  // ---------------------------------------- VMS_AICAM APIS ----------------------------------------

public async getAllSequence(page: number, limit: number) {
    const query = {
      page: page,
      limit: limit,
     };
    const result = await this.get(this.sequenceUrls_aicam.getAllSequence, query);
    // console.log('result', result);
    return result;
  }

public async createSequence(
    sequenceName: string,
    presetList: Array<any>,
    time: number,
    note: string,
  ) {
    const data = {
      sequenceName,
      presetList,
      time,
      note,
     };
    const result = await this.post(this.sequenceUrls_aicam.addSequence, data);
     return result;
  }
  public async deleteSequence(id: string) {
    const query = {
     _id :id
     };
    //  const url = this.generateUrlWithParams(this.videoUrls_aicam.commonByParam, query);
    const result = await this.delete(this.sequenceUrls_aicam.deleteSequence, query);
    console.log('result', result,id);
    return result;
  }
  public async updateSequence(
    id:string,
    sequenceName: string,
    presetList: Array<any>,
    time: number,
    note: string,
  ) {
    const data = {
      sequenceName,
      presetList,
      time,
      note,
      replace: true
     };
    //  const query = id? {_id:id } : null;
      const query = {
     id :id
     };
     const url = this.generateUrlWithParams(this.sequenceUrls_aicam.updateSequence, data);
      // console.log('data',url)
    const result = await this.post(url + '?_id='+ id, data);
    // console.log('data',result)
    return result;
  }
  // ------------------------------------------------------------------------------------------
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



  /************************************************************************************************
 *                                          PRIVATE REGION
 ************************************************************************************************/

  /**
   * @param url {string}
   * @param query {any} { key1: value1, key2: value2, ... }
   * @returns Response body.
   */
  private async get<T = any>(url: string, query: any = null): Promise<T | undefined> {
    if (query) {
      url += this.generateQueryString(query);
    }

    try {
      const res = await this.axiosCaller.get<T>(url, this.getBearerHeader());
      return res.data;
    } catch (error: any) {
      const status = error?.response?.status;
      if (status === 403) {
        this.auth.clearCache();
        this.ser.showInfo('Hết thời hạn trong chương trình, đề nghị đăng nhập lại!');
        this.router.navigate(['login']);
      } else {
        console.error('API error:', error);
      }
      return undefined;
    }
  }

  /**
   * @param url {string}
   * @param data {any} { key1: value1, key2: value2, ... }
   * @param needToken {boolean} Send bearer token along with the request? Default: true
   * @returns Response body.
   */
  private async post<T = any>(url: string, data: any, token?: string): Promise<T> {
    try {
      const res = await this.axiosCaller.post<T>(url, data, this.getBearerHeader(token));
      return res.data;
    } catch (error: any) {
      const status = error?.response?.status;
      if (status === 403) {
        this.auth.clearCache();
        this.ser.showInfo('Hết thời hạn trong chương trình, đề nghị đăng nhập lại!');
        this.router.navigate(['login']);
      } else {
        console.error('API error:', error);
      }
      throw error;
    }
  }

  /**
   * @param url {string}
   * @param data {any} { key1: value1, key2: value2, ... }
   * @returns Response body.
   */
  private async put<T = any>(url: string, data: any): Promise<T> {
    try {
      const res = await this.axiosCaller.put<T>(url, data, this.getBearerHeader());
      return res.data;
    } catch (error: any) {
      const status = error?.response?.status;
      if (status === 403) {
        this.auth.clearCache();
        this.ser.showInfo('Hết thời hạn trong chương trình, đề nghị đăng nhập lại!');
        this.router.navigate(['login']);
      } else {
        console.error('API error:', error);
      }
      throw error;
    }
  }

  /**
   * @param url {string}
   * @param query {any} { key1: value1, key2: value2, ... }
   * @returns Response body.
   */
  private async delete<T = any>(url: string, query: any = null): Promise<T | undefined> {
    if (query) {
      url += this.generateQueryString(query);
    }

    try {
      const res = await this.axiosCaller.delete<T>(url, this.getBearerHeader());
      return res.data;
    } catch (error: any) {
      const status = error?.response?.status;
      if (status === 403) {
        this.auth.clearCache();
        this.ser.showInfo('Hết thời hạn trong chương trình, đề nghị đăng nhập lại!');
        this.router.navigate(['login']);
      } else {
        console.error('API error:', error);
      }
      return undefined;
    }
  }

  /**
   * Generate axios headers' config.
   *
   * @param token {string}
   * @returns Axios headers' config if token is not passed or passed as a not empty string.
   * Otherwise, an empty string token mean no header config.
   */
  private getBearerHeader(token?: string) {
    const accessToken = token ?? this.auth.userInfo?.token;
    if (!accessToken) return undefined;
    return {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    };
  }

  /**
   * @param query {any} { key1: value1, key2: value2, ... }
   * @returns Query string `?key1=value1&key2=value2...`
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

  private generateUrlWithQuery(url: string, query: any): string {
    if (!query) return url;

    const queryString = new URLSearchParams(query).toString();
    const joinChar = url.includes('?') ? '&' : '?';

    return `${url}${joinChar}${queryString}`;
  }


}
