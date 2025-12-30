import { Injectable } from '@angular/core';
import axios from 'axios';
import { sha256 } from 'js-sha256';
import { CameraInfo2, ICameraInfo } from '../interfaces/camera-info';
import { AppConfigService } from './app-config.service';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';
import { ShareDataService } from '../pages/share-data.service';
import * as XLSX from 'xlsx';
import { Workbook } from 'exceljs';
import * as fs from 'file-saver';


declare function calcMD5(msg: string): void;

const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
const EXCEL_EXTENSION = '.xlsx';
const DEFAULT_REQUEST_TIMEOUT = 40000; // 20 seconds
// var HOST_PORT =  globalConfig.apiEndPoint
// globalConfig.
// var PORT_API = "6868";
// PORT_API = (PORT_API != "null" && PORT_API != "") ? ":" + PORT_API : "";
// var LINK = '10.70.110.112';
// var HOST_API_ADMIN = "http" + "://" + LINK + PORT_API + "/admin/api";
// var HOST_API_TRAFFIC = "http" + "://" + LINK + PORT_API + "/traffic/api";
// var HOST_API_TRAFFIC_WARNING = "http" + "://" + LINK + ":" + "5050";
// var HOST_API_FACE = "http" + "://" + LINK + PORT_API + "/face/api";
// var HOST_UPLOAD_FACE = "http" + "://" + LINK + PORT_API + "/face/uploads/";
// var HOST_API_FACE_WARNING = "http" + "://" + LINK + ":" + "5050";
// var HOST_API_VMS = "http" + "://" + LINK + PORT_API + "/vms/api";
// var HOST_API_ACCOUNT = "http" + "://" + LINK + PORT_API + "/account/api";
// var HOST_ACCOUNT = "http" + "://" + LINK + PORT_API + "/account";

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private axiosCaller: any;
  mapUrl = 'https://nominatim.openstreetmap.org/reverse?format=jsonv2&';
  linkUrl = 'http://127.0.0.1:1111/send_mjpeg/{1}/@@@';

  HOST_PORT = this.globalConfig.apiEndPoint;

  HOST_ACCOUNT_AUTH = this.HOST_PORT + "/account/auth";
  HOST_API_ADMIN = this.HOST_PORT + "/admin/api";
  HOST_API_VMS = this.HOST_PORT + "/vms/api";
  // ====================================================================
  private authUrls = {
    login: '/auth/login',
    logout: '/auth/logout',
    resetPassword: '/auth/user/{1}/reset-password',
    verifyOtp: '/auth/verify-otp',
  };

  private cameraUrls = {
    common: '/cameras',
    commonById: '/cameras/{1}',
    getAllWithoutServicesStatus: '/cameras/all',
    getStatus: '/cameras/status',
  };

  private cameraGroupUrls = {
    common: '/camera-group',
    commonById: '/camera-group/{1}',
    getAll: '/camera-groups',
    assignCamerasToGroup: '/camera-group/{1}/cameras',
  };
  private cameraCore2Urls = {
    common: '/v2/cameras',
    commonById: '/v2/cameras/{1}',
    getAllWithoutServicesStatus: '/v2/cameras/all',
    getStatus: '/v2/cameras/status',
    updateCameraV2: '/v2/cameras/{1}',
    getHashKey: '/v2/videos/keys?serverId=Corev2',
    restartStream: '/v2/cameras/{1}',
    stopCamera: '/v2/stopcamera/{1}'
    // getHashKey: '/v2/videos/keys?ccid=' '/v2/videos/keys?serverId=Corev2'
  };

  private favoriteUrls = {
    common: '/favorite',
    commonById: '/favorite?id={1}',
    getAll: '/favorites',
  };

  private hlsStreamUrls = {
    activate: '/restreaming/activate',
    deactivate: '/restreaming/deactivate',
    start: '/restreaming/start',
    stop: '/restreaming/stop',
    restart: '/restreaming/restart',
  };

  private metaUrls = {
    common: '/meta',
    commonById: '/meta/{1}',
  };

  private mjpegStreamUrls = {
    activate: '/mjpeg/activate',
    deactivate: '/mjpeg/deactivate',
    start: '/mjpeg/start',
    stop: '/mjpeg/stop',
  };

  private organizationUrls = {
    common: '/auth/organization',
    commonById: '/auth/organization/{1}',
    getAll: '/auth/organizations',
  };

  private roadUrls = {
    common: '/auth/road',
    commonById: '/auth/road/{1}',
    getAll: '/auth/roads',
  };

  private jobUrls = {
    common: '/auth/job',
    commonById: '/auth/job/{1}',
    getAll: '/auth/jobs',
  };

  private faceUrls = {
    common: '/auth/face',
    commonById: '/auth/face/{1}',
    getAll: '/auth/faces',
  };

  private permissionUrls = {
    common: '/auth/permission',
    commonById: '/auth/permission/{1}',
    getAll: '/auth/permissions',
  };

  private ptzUrls = {
    testconn: '/ptz/test-connection',
    movePtz: '/ptz/move-camera',
    moveHomePtz: '/ptz/move-camera-home',
    snapshotPtz: '/ptz/camera-snapshot',
    statusPtz: '/ptz/camera-status',

  }

  private recordingUrls = {
    activate: '/recording/activate',
    deactivate: '/recording/deactivate',
    start: '/recording/start',
    stop: '/recording/stop',
    restart: '/recording/restart',
  };
  private rtspUrls = {
    activate: '/rtsp/activate',
    deactivate: '/rtsp/deactivate',
    start: '/rtsp/start',
    stop: '/rtsp/stop',
    restart: '/rtsp/restart',
  };

  private roleUrls = {
    common: '/auth/role',
    commonById: '/auth/role/{1}',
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

  private serverUrls = {
    common: '/server',
    commonById: '/server/{1}',
    getAll: '/servers',
    getResource: '/v2/system/info?serverId={1}'
  }

  private userUrls = {
    common: '/auth/user',
    commonWithUsername: '/auth/user/{1}',
    getAll: '/auth/users',
    changePassword: '/auth/user/{1}/password',
    changeOrganization: '/auth/user/{1}/organization/{2}',
    assignOrRemoveOneRoleToUser: '/auth/user/{1}/role/{2}',
    assignMultipleRolesToUser: '/auth/user/{1}/roles',
    getResourceServer: '/users/resource?serverId='
  };

  private videoUrls = {
    common: '/videos',
    getPlaybackLink: '/videos/link',
    search: '/videos/search',
  };
  private videoUrlsCore2 = {
    common: '/v2/videos',
    getPlaybackLink: '/v2/videos/link',
    search: '/v2/videos/search',
  };

  private webSocketStreamUrls = {
    activate: '/ws-streaming/activate',
    deactivate: '/ws-streaming/deactivate',
    start: '/ws-streaming/start',
    stop: '/ws-streaming/stop',
  };

  private loggedUrls = {
    getAll: '/log',
    getById: '/log/{1}',
  };

  private Urls_login_aicam = {
    getLogin: this.HOST_ACCOUNT_AUTH + '/login',
    getLogout: this.HOST_ACCOUNT_AUTH + '/logout',
  };
  private cameraUrls_aicam = {
    commonTree: this.HOST_API_ADMIN + '/camera/getTree?show_demo=true&group=0,2',
    commonById: this.HOST_API_ADMIN + '/camera/{1}',
    getAll: this.HOST_API_ADMIN + '/camera/all?limit=1001',
    getStatus: '/cameras/status',
  };
  private videoUrls_aicam = {
    commonByParam: this.HOST_API_VMS + '/vms-search-by-date',
    commonById: this.HOST_API_VMS + '/camera/{1}',
    getVideo: this.HOST_API_VMS + "/playback_link/{1}",
    getStatus: this.HOST_API_VMS + "/playback_link/status/{1}",
    getVideoDownload: this.HOST_API_VMS + "/vms/search?group=2",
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

    //console.log('aa',this.axiosCaller)
  }

  // ---------------------------------------- AUTH_AICAM APIS ----------------------------------------

  public async login_aicam(username: string, password: string) {
    const data = {
      username,
      password: calcMD5(password),
    };
    const result = await this.post(this.Urls_login_aicam.getLogin, data, '');
    return result?.data;
  }

  public async verifyOtp_aicam(username: string, otp: string) {
    const data = {
      username,
      otp,
    };
    const result = await this.post(this.authUrls.verifyOtp, data, '');
    return result.data;
  }

  public async verifyResetPassOtp_aicam(username: string, otp: string, type: string) {
    const data = {
      username,
      otp,
      type
    };
    const result = await this.post(this.authUrls.verifyOtp, data, '');
    return result.data;
  }

  public async logout_aicam(id: string, ip: string = null) {
    let data ={
      _id: id,
      ip:this.HOST_PORT
    }
     const result = await this.post(this.Urls_login_aicam.getLogout, data);
     return result.data;
  }

  public async resetPassword_aicam(username: string) {
    const url = this.generateUrlWithParams(this.authUrls.resetPassword, username);
    const result = await this.post(url, null, '');

    return result.data;
  }

  public async verifyResetPassword_aicam(username: string, otp: string) {
    const url = this.generateUrlWithParams(this.authUrls.resetPassword, username);
    const result = await this.post(url, null, '');

    return result.data;
  }

  // ---------------------------------------- CAMERA_AICAM APIS ----------------------------------------
  public async getAllCameras_aicam() {
    // const query = {
    //   orgId: this.auth.userInfo.orgId,
    //   tree: asTree ? 1 : undefined,
    // };
    // console.log('----------------------------------------------------HERE',this.cameraUrls_aicam.commonTree)
    let result = await this.get(this.cameraUrls_aicam.commonTree, '');
    //  console.log('----------------------------------------------------',result)
    return result.data;
  }

  public async getAllCameras_aicams() {
    // const query = {
    //   orgId: this.auth.userInfo.orgId,
    //   tree: asTree ? 1 : undefined,
    // };
    // console.log('----------------------------------------------------HERE',this.cameraUrls_aicam.commonTree)
    let result = await this.get(this.cameraUrls_aicam.getAll, '');
    //  console.log('----------------------------------------------------',result)
    return result.data;
  }

  /**
   * @deprecated Use getAllCameras instead.
   * @returns Response body.
   */
  public async getAllCamerasWithoutServicesStatus_aicam() {
    const query = {
      orgId: this.auth.userInfo.orgId,
    };
    const result = await this.get(this.cameraUrls.getAllWithoutServicesStatus, query);
    return result.data;
  }

  /**
   * @deprecated Use getAllCameras instead.
   * @returns Response body.
   */
  public async getStatusOfAllCameras_aicam() {
    const query = {
      orgId: this.auth.userInfo.orgId,
    };
    const result = await this.get(this.cameraUrls.getStatus, query);

    return result.data;
  }

  public async getCameraById_aicam(cameraId: string) {
    const url = this.generateUrlWithParams(this.cameraUrls_aicam.commonById, cameraId);
    const result = await this.get(url);
    // console.log(result);
    return result.data;
  }

  // ---------------------------------------- VMS_AICAM APIS ----------------------------------------

  public async getVideoByParam(camera_id: string, start_date: number, end_date: number) {
    const query = {
      camera_id: camera_id,
      toTimeTimeStamp: start_date,
      fromTimeTimeStamp: end_date
    };
    //  const url = this.generateUrlWithParams(this.videoUrls_aicam.commonByParam, query);
    const result = await this.get(this.videoUrls_aicam.commonByParam, query);
    // console.log('result', result);
    return result.data;
  }
  public async getVideoByParamId(camera_id: string) {
    const query = {
      camera_id: camera_id,
    }
    const result = await this.get(this.videoUrls_aicam.commonByParam, query);
    // console.log('result', result);
    return result.data;
  }

  public async getVideoToMediaServer(id: string, media_server_id: string, stream_name: string) {
    const query = {
      media_server_id: media_server_id,
      stream_name: stream_name,
    }
    const url = this.generateUrlWithParams(this.videoUrls_aicam.getVideo, id);
    const result = await this.get(url, query);
    return result.data;
  }

  public async getStatusVideo(id: string, media_server_id: string) {
    const query = {
      media_server_id: media_server_id,
    }
    const url = this.generateUrlWithParams(this.videoUrls_aicam.getStatus, id);
    const result = await this.get(url, query);
    return result.data;
  }
  public async getVideoDownload(camera_name: string, start_date: number, end_date: number) {
    const query = {
      camera_name: camera_name,
      start_date: start_date,
      end_date: end_date
    }
    const url = this.generateUrlWithQuery(this.videoUrls_aicam.getVideoDownload, query);
    const result = await this.get(url);
    console.log('result', result);
    return result.data;
  }
  // ------------------------------------------------------------------------------------------
  public async getAllPreset(page: number, limit: number) {
    const query = {
      page: page,
      limit: limit,
<<<<<<< HEAD
     };
    
=======
    };
    //  const url = this.generateUrlWithParams(this.videoUrls_aicam.commonByParam, query);
>>>>>>> dev
    const result = await this.get(this.presetUrls_aicam.getAllPreset, query);
    console.log('result', result);
    return result.data;
  }

<<<<<<< HEAD
  public async getPresetFromUserId(userId:string) {
    const query = {
      userId:userId
     };
    
    const result = await this.get(this.presetUrls_aicam.getPresetFromUserId, query);
    // console.log('result', result);
    return result.data;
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
     return result.data;
  }
  public async deletePreset(id: string) {
    const query = {
     _id :id
     };
     const result = await this.delete(this.presetUrls_aicam.deletePreset, query);
    return result.data;
  }
  public async updatePreset(
    id :string,
=======
  public async createPreset(
>>>>>>> dev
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
    return result.data;
  }
  public async deletePreset(id: string) {
    const query = {
      _id: id
    };
    //  const url = this.generateUrlWithParams(this.videoUrls_aicam.commonByParam, query);
    const result = await this.delete(this.presetUrls_aicam.deletePreset, query);
    console.log('result', result, id);
    return result;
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
    //   const query = {
    //  _id :id
    //  };
    const url = this.generateUrlWithParams(this.presetUrls_aicam.updatePreset, '');
    //  console.log('data',url)
    const result = await this.post(url + '?_id=' + id, data);
    // console.log('data',result)
    return result.data;
  }
  //==========================================Sequence==============================================
  public async getAllSequence(page: number, limit: number) {
    const query = {
      page: page,
      limit: limit,
    };
    //  const url = this.generateUrlWithParams(this.videoUrls_aicam.commonByParam, query);
    const result = await this.get(this.sequenceUrls_aicam.getAllSequence, query);
    // console.log('result', result);
    return result.data;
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
    return result.data;
  }

  public async deleteSequence(id: string) {
<<<<<<< HEAD
    const query = {
     _id :id
     };
    //  const url = this.generateUrlWithParams(this.videoUrls_aicam.commonByParam, query);
    const result = await this.delete(this.sequenceUrls_aicam.deleteSequence, query);
    // console.log('result', result,id);
    return result.data;
=======
    const url = `${this.sequenceUrls_aicam.deleteSequence}?_id=${id}`;

    try {
      const axiosResponse = await this.axiosCaller.delete(url, this.getBearerHeader());

      if (axiosResponse.data && axiosResponse.data.status === 'OK') {
        return axiosResponse.data;
      } else {
        throw new Error(axiosResponse.data?.message || 'Xóa Sequence thất bại');
      }
    } catch (error: any) {
      console.error('Lỗi deleteSequence:', error);

      // Chuyển mọi lỗi thành một Error có message tổng quát, không lộ chi tiết hệ thống
      let userMessage = 'Xóa Sequence thất bại';

      // Nếu lỗi bắt được là do backend trả về (ví dụ throw ở trên)
      if (error?.message && !error.response) {
        userMessage = error.message;
      }
      // Nếu là lỗi từ Axios (có response)
      else if (error?.response?.data?.message) {
        userMessage = error.response.data.message;
      }

      throw new Error(userMessage);
    }
>>>>>>> dev
  }

  public async updateSequence(
    id: string,
    sequenceName: string,
    presetList: any[],
    time: number,
    note?: string,
  ) {
    const data = {
      _id: id,
      sequenceName,
      presetList,
      time,
      note,
      replace: true
<<<<<<< HEAD
     };
     
     const url = `${this.sequenceUrls_aicam.updateSequence}?_id=${encodeURIComponent(id)}`;
      const result = await this.post(url , data);
    return result?.data;
  }
=======
    };
>>>>>>> dev

    const url = `${this.sequenceUrls_aicam.updateSequence}?_id=${id}`;

    try {
      const axiosResponse = await this.axiosCaller.post(url, data, this.getBearerHeader());

      if (axiosResponse.data && axiosResponse.data.status === 'OK') {
        return axiosResponse.data;
      } else {
        throw new Error(axiosResponse.data?.message || 'Cập nhật Sequence thất bại');
      }
    } catch (error: any) {
      console.error('Lỗi updateSequence:', error);

      // Message tổng quát dành cho UI
      let userMessage = 'Cập nhật Sequence thất bại';

      // Ưu tiên lấy message từ backend nếu có
      if (error?.message && !error.response) {
        userMessage = error.message;
      } else if (error?.response?.data?.message) {
        userMessage = error.response.data.message;
      }

      throw new Error(userMessage);
    }
  }

  // ---------------------------------------- AUTH APIS ----------------------------------------

  public async login(username: string, password: string) {
    const data = {
      username,
      password: sha256(password),
    };
    //console.log('data' ,data)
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

  public async verifyResetPassOtp(username: string, otp: string, type: string) {
    const data = {
      username,
      otp,
      type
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

  public async verifyResetPassword(username: string, otp: string) {
    const url = this.generateUrlWithParams(this.authUrls.resetPassword, username);
    const result = await this.post(url, null, '');

    return result.data;
  }


  // ---------------------------------------- CAMERA APIS ----------------------------------------

  public async createCamera(cameraInfo: ICameraInfo) {
    const result = await this.post(this.cameraUrls.common, cameraInfo);

    return result.data;
  }

  public async getAllCameras(asTree: boolean) {
    const query = {
      orgId: this.auth.userInfo.orgId,
      tree: asTree ? 1 : undefined,
    };
    // console.log('----------------------------------------------------HERE')
    let result = await this.get(this.cameraUrls.common, query);
    // console.log('----------------------------------------------------',result)
    return result.data;
  }

  /**
   * @deprecated Use getAllCameras instead.
   * @returns Response body.
   */
  public async getAllCamerasWithoutServicesStatus() {
    const query = {
      orgId: this.auth.userInfo.orgId,
    };
    const result = await this.get(this.cameraUrls.getAllWithoutServicesStatus, query);

    return result.data;
  }

  /**
   * @deprecated Use getAllCameras instead.
   * @returns Response body.
   */
  public async getStatusOfAllCameras() {
    const query = {
      orgId: this.auth.userInfo.orgId,
    };
    const result = await this.get(this.cameraUrls.getStatus, query);

    return result.data;
  }

  public async getCameraById(cameraId: string) {
    const url = this.generateUrlWithParams(this.cameraUrls.commonById, cameraId);
    const result = await this.get(url);

    return result.data;
  }

  public async updateCamera(cameraInfo: ICameraInfo) {
    const url = this.generateUrlWithParams(this.cameraUrls.commonById, cameraInfo.cameraId);
    const result = await this.put(url, cameraInfo);

    return result.data;
  }

  public async deleteCamera(cameraId: string, force: boolean) {
    const url = this.generateUrlWithParams(this.cameraUrls.commonById, cameraId);
    const query = force ? { force } : null;
    const result = await this.delete(url, query);

    return result.data;
  }

  // ---------------------------------------- CAMERA GROUP APIS ----------------------------------------

  public async createCameraGroup(name: string, description: string) {
    const data = {
      name,
      description,
    };
    const result = await this.post(this.cameraGroupUrls.common, data);

    return result.data;
  }

  public async getAllCameraGroups() {
    const result = await this.get(this.cameraGroupUrls.getAll);

    return result.data;
  }

  public async updateCameraGroup(groupId: string, name: string, description: string) {
    const data = {
      name,
      description,
    };
    const url = this.generateUrlWithParams(this.cameraGroupUrls.commonById, groupId);
    const result = await this.put(url, data);

    return result.data;
  }

  public async assignCamerasToGroup(groupId: string, cameraIds: string[]) {
    const data = {
      cameraIds,
    };
    const url = this.generateUrlWithParams(this.cameraGroupUrls.assignCamerasToGroup, groupId);
    const result = await this.put(url, data);

    return result.data;
  }

  public async deleteCameraGroup(groupId: string) {
    const url = this.generateUrlWithParams(this.cameraGroupUrls.commonById, groupId);
    const result = await this.delete(url);

    return result.data;
  }
  // ---------------------------------------- CAMERA CORE2 ----------------------------------------

  public async create_Camera(cameraInfo: any) {
    const result = await this.post(this.cameraCore2Urls.common, cameraInfo);
    return result.data;
  }

  public async getAll_Cameras() {
    const orgId = this.auth.userInfo.orgId;
    const result = await this.get(this.cameraCore2Urls.common + '?orgId=' + orgId);
    return result.data;
  }
  public async getCameraBy_Id(cameraId: string) {
    const url = this.generateUrlWithParams(this.cameraCore2Urls.commonById, cameraId);
    const result = await this.get(url);
    return result.data;
  }
  public async updateCameraV2(cameraInfo: any) {
    const cameraId = cameraInfo.cameraID;
    const url = this.generateUrlWithParams(this.cameraCore2Urls.updateCameraV2, cameraId);
    const result = await this.put(url, cameraInfo);
    return result.data;
  }
  public async deleteCameras(cameraId: string, force: boolean) {
    // const orgId = this.auth.userInfo.orgId;
    const url = this.generateUrlWithParams(this.cameraCore2Urls.updateCameraV2, cameraId);
    const query = force ? { force } : null;
    // const result = await this.get(this.cameraCore2Urls.updateCameraV2 + '?orgId=' + orgId);
    const result = await this.delete(url, query);
    return result.data;
  }
  public async getHashKey(serverId: string) {
    // const orgId = this.auth.userInfo.orgId;
    const result = await this.get(this.cameraCore2Urls.getHashKey + serverId);
    return result.data;
  }
  public async restartStream(cameraId: string) {
    // const orgId = this.auth.userInfo.orgId;
    const url = this.generateUrlWithParams(this.cameraCore2Urls.restartStream, cameraId);
    const result = await this.post(url, '');
    return result.data;
  }
  public async stopStream(cameraId: string) {
    // const orgId = this.auth.userInfo.orgId;
    const url = this.generateUrlWithParams(this.cameraCore2Urls.stopCamera, cameraId);
    const result = await this.get(url);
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
    console.log(data)
    const result = await this.post(this.favoriteUrls.common, data);
    return result.data;
  }

  public async getAllFavorites() {
    const result = await this.get(this.favoriteUrls.getAll);
    return result.data;
  }

  public async deleteFavorite(favoriteId: string) {
    const url = this.generateUrlWithParams(this.favoriteUrls.commonById, favoriteId);
    console.log('url', url)
    const result = await this.delete(url);

    return result.data;
  }

  // ---------------------------------------- HLS STREAM APIS ----------------------------------------

  // public async activateHls(cameraId: string, codec: string) {
  //   const data = {
  //     cameraId,
  //     codec,
  //   };
  //   const result = await this.post(this.hlsStreamUrls.activate, data);

  //   return result.data;
  // }
  public async activateHls(cameraId: string, codec: string, restreamType: string) {
    const data = {
      cameraId,
      codec,
      restreamType,
    };
    const result = await this.post(this.hlsStreamUrls.activate, data);

    return result.data;
  }

  public async deactivateHls(cameraId: string) {
    const data = {
      cameraId,
    };
    const result = await this.post(this.hlsStreamUrls.deactivate, data);
    // console.log(result);
    return result.data;
  }

  public async startHls(cameraId: string, codec: string) {
    const data = {
      cameraId,
      codec,
    };
    const result = await this.post(this.hlsStreamUrls.start, data);

    return result.data;
  }

  public async stopHls(cameraId: string) {
    const data = {
      cameraId,
    };
    const result = await this.post(this.hlsStreamUrls.stop, data);

    return result.data;
  }

  public async restartHls(cameraId: string) {
    const data = {
      cameraId,
    };
    const result = await this.post(this.hlsStreamUrls.restart, data);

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
    // console.log('result',result)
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

  // ---------------------------------------- MJPEG STREAM APIS ----------------------------------------

  public async activateMjpeg(cameraId: string, size: string) {
    const data = {
      cameraId,
      size,
    };
    const result = await this.post(this.mjpegStreamUrls.activate, data);

    return result.data;
  }

  public async deactivateMjpeg(cameraId: string) {
    const data = {
      cameraId,
    };
    const result = await this.post(this.mjpegStreamUrls.deactivate, data);

    return result.data;
  }

  public async startMjpeg(cameraId: string, size: string) {
    const data = {
      cameraId,
      size,
    };
    const result = await this.post(this.mjpegStreamUrls.start, data);

    return result.data;
  }

  public async stopMjpeg(cameraId: string) {
    const data = {
      cameraId,
    };
    const result = await this.post(this.mjpegStreamUrls.stop, data);

    return result.data;
  }

  // ---------------------------------------- ORGANIZATION APIS ----------------------------------------

  public async createOrganization(
    organizationId: string,
    parentCode: string,
    description: string,
    address: string,
    lat: string,
    lng: string
  ) {
    const data = {
      orgId: organizationId,
      parentCode,
      orgDescription: description,
      address,
      lat,
      lng,
    };
    const result = await this.post(this.organizationUrls.common, data);

    return result.data;
  }

  public async updateTuyenDuong(
    data: any
  ) {

    const result = await this.put(this.roadUrls.common, data);

    return result.data;
  }

  public async deleteTuyenDuong(
    road: any
  ) {
    const url = await this.generateUrlWithParams(this.roadUrls.commonById, road.id);
    const result = await this.delete(url);
    return result.data;
  }

  public async addTuyenDuong(
    data: any
  ) {


    console.log('addTuyenDuong ', data);
    const result = await this.post(this.roadUrls.common, data);

    return result.data;
  }

  public async getAllOrganizations() {
    const result = await this.get(this.organizationUrls.getAll);

    return result.data;
  }

  public async getListTuyenDuong() {
    const url = await this.generateUrlWithParams(this.roadUrls.getAll);
    const result = await this.get(url);

    return result.data;
  }

  public async getOrganizationsId(organizationId: string) {
    const url = this.generateUrlWithParams(this.organizationUrls.commonById, organizationId);
    const result = await this.get(url);

    return result.data;
  }

  public async updateOrganization(
    organizationId: string,
    parentCode: string,
    description: string,
    address: string,
    lat: string,
    lng: string,
    status: string
  ) {
    const data = {
      parentCode,
      orgDescription: description,
      address,
      lat,
      lng,
      status,
    };
    const url = this.generateUrlWithParams(this.organizationUrls.commonById, organizationId);
    const result = await this.put(url, data);

    return result.data;
  }

  public async deleteOrganization(organizationId: string) {
    const url = this.generateUrlWithParams(this.organizationUrls.commonById, organizationId);
    const result = await this.delete(url);

    return result.data;
  }

  // ---------------------------------------- PERMISSION APIS ----------------------------------------

  public async createPermission(
    permissionId: string,
    permissionDescription: string,
    api: string,
    assetType: string
  ) {
    const data = {
      permissionId,
      permissionDescription,
      api,
      assetType,
    };
    const result = await this.post(this.permissionUrls.common, data);

    return result.data;
  }

  public async getAllPermissions() {
    const result = await this.get(this.permissionUrls.getAll);

    return result.data;
  }

  public async updatePermission(
    permissionId: string,
    permissionDescription: string,
    api: string,
    assetType: string
  ) {
    const data = {
      permissionDescription,
      api,
      assetType,
    };
    const url = this.generateUrlWithParams(this.permissionUrls.commonById, permissionId);
    const result = await this.put(url, data);

    return result.data;
  }

  public async deletePermission(permissionId: string) {
    const url = this.generateUrlWithParams(this.permissionUrls.commonById, permissionId);
    const result = await this.delete(url);

    return result.data;
  }
  // ---------------------------------------- PTZ ----------------------------------------

  public async getTest_Connection(
    hostname: string,
    username: string,
    password: string,
    port: string
  ) {
    const data = {
      hostname,
      username,
      password,
      port
    };
    const result = await this.post(this.ptzUrls.testconn, data);
    return result.data;
  }
  public async getMovePtz(
    hostname: string,
    username: string,
    password: string,
    port: string,
    x: number,
    y: number,
    zoom: number,
    isAbsolute: boolean
  ) {
    const data = {
      hostname,
      username,
      password,
      port,
      x,
      y,
      zoom,
      isAbsolute
    };
    const result = await this.post(this.ptzUrls.movePtz, data);
    return result.data;
  }
  public async getMoveHomePtz(
    hostname: string,
    username: string,
    password: string,
    port: string,
  ) {
    const data = {
      hostname,
      username,
      password,
      port
    };
    const result = await this.post(this.ptzUrls.moveHomePtz, data);
    return result.data;
  }
  public async getSnapshotPtz(
    hostname: string,
    username: string,
    password: string,
    port: string,

  ) {
    const data = {
      hostname,
      username,
      password,
      port
    };
    const result = await this.post(this.ptzUrls.snapshotPtz, data);
    return result.data;
  }
  public async getStatusPtz(
    hostname: string,
    username: string,
    password: string,
    port: string

  ) {
    const data = {
      hostname,
      username,
      password,
      port
    };
    const result = await this.post(this.ptzUrls.statusPtz, data);
    return result.data;
  }
  // ---------------------------------------- RECORDING APIS ----------------------------------------

  // public async activateRecording(cameraId: string, interval?: number, output?: string) {
  //   const data = {
  //     cameraId,
  //     interval,
  //     output,
  //   };
  //   const result = await this.post(this.recordingUrls.activate, data);

  //   return result.data;
  // }

  public async activateRecording(cameraId: string, codec: string, recordType: string, rate?: string, size?: string) {
    const data = {
      cameraId,
      codec,
      recordType,
      rate,
      size,
    };
    const result = await this.post(this.recordingUrls.activate, data);

    return result.data;
  }

  public async deactivateRecording(cameraId: string) {
    const data = {
      cameraId,
    };
    const result = await this.post(this.recordingUrls.deactivate, data);

    return result.data;
  }

  public async startRecording(cameraId: string, interval?: number, output?: string) {
    const data = {
      cameraId,
      interval,
      output,
    };
    const result = await this.post(this.recordingUrls.start, data);

    return result.data;
  }

  public async stopRecording(cameraId: string) {
    const data = {
      cameraId,
    };
    const result = await this.post(this.recordingUrls.stop, data);

    return result.data;
  }

  public async restartRecording(cameraId: string) {
    const data = {
      cameraId,
    };
    const result = await this.post(this.recordingUrls.restart, data);

    return result.data;
  }

  // ---------------------------------------- ROLE APIS ----------------------------------------

  public async createRole(
    roleId: string,
    roleDescription: string,
    isDefault: boolean,
    permissionIds: string[],
    isCreate: boolean
  ) {
    const data = {
      roleId,
      roleDescription,
      isDefault,
      permissionIds,
      isCreate
    };
    const result = await this.post(this.roleUrls.common, data);

    return result.data;
  }

  public async getAllRoles(asTree: boolean) {
    const query = {
      tree: +asTree,
    };
    const result = await this.get(this.roleUrls.getAll, query);

    return result.data;
  }

  public async updateRole(roleId: string, roleDescription: string, isDefault: boolean) {
    const data = {
      roleDescription,
      isDefault,
    };
    const url = this.generateUrlWithParams(this.roleUrls.commonById, roleId);
    const result = await this.put(url, data);

    return result.data;
  }

  public async deleteRole(roleId: string) {
    const url = this.generateUrlWithParams(this.roleUrls.commonById, roleId);
    const result = await this.delete(url);

    return result.data;
  }
  public async getAllRolesPermissions() {
    const result = await this.get(this.roleUrls.getAllWithPermissions);
    return result.data;
  }
  public async getRolesToId(roleId: string) {
    const url = this.generateUrlWithParams(this.roleUrls.commonById, roleId);
    const result = await this.get(url);
    //  const result = await this.get(this.roleUrls.commonById, roleId);
    return result.data;
  }

  // ---------------------------------------- RTSP APIS ----------------------------------------


  public async activateRtsp(cameraId: string, recordType: string) {
    const data = {
      cameraId,
      recordType

    };
    const result = await this.post(this.rtspUrls.activate, data);

    return result.data;
  }

  public async deactivateRtsp(cameraId: string) {
    const data = {
      cameraId,
    };
    const result = await this.post(this.rtspUrls.deactivate, data);

    return result.data;
  }

  public async startRtsp(cameraId: string, interval?: number, output?: string) {
    const data = {
      cameraId,
      interval,
      output,
    };
    const result = await this.post(this.rtspUrls.start, data);

    return result.data;
  }

  public async stopRtsp(cameraId: string) {
    const data = {
      cameraId,
    };
    const result = await this.post(this.rtspUrls.stop, data);

    return result.data;
  }

  public async restartRtsp(cameraId: string) {
    const data = {
      cameraId,
    };
    const result = await this.post(this.rtspUrls.restart, data);

    return result.data;
  }

  //------------------------------------------ UNITS APIS------------------------------------------
  public async getAllOrg() {
    // const query = {
    //   tree: +asTree,
    // };
    const result = await this.get(this.roleUrls.getAll);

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
    return result;
  }

  // public async deleteSequence(sequenceId: string) {
  //   const url = this.generateUrlWithParams(this.sequenceUrls.commonById, sequenceId);
  //   const result = await this.delete(url);

  //   return result.data;
  // }
  // ---------------------------------------- SERVER APIS ----------------------------------------

  public async getAllServers() {
    const result = await this.get(this.serverUrls.getAll);
    return result.data;
  }
  public async createServers(
    serverId: string,
    serverName: string,
    serverDescription: string,
    ipAddress: string,
    domain: string,
    port: string,
    hlsPublicPort: string,
    videoPublicPort: string,
    mjpegPublicPort: string,
    wsStreamPublicPort: string,
    wsPtzPublicPort: string,
    orgIds: string[]
  ) {
    const data = {
      serverId,
      serverName,
      serverDescription,
      ipAddress,
      domain,
      port,
      hlsPublicPort,
      videoPublicPort,
      mjpegPublicPort,
      wsStreamPublicPort,
      wsPtzPublicPort,
      orgIds,
      rtmpPublicPort: ''
    }
    const result = await this.post(this.serverUrls.common, data);
    return result.data;
  }
  public async updateServers(
    serverId: string,
    serverName: string,
    serverDescription: string,
    ipAddress: string,
    domain: string,
    port: string,
    hlsPublicPort: string,
    videoPublicPort: string,
    mjpegPublicPort: string,
    wsStreamPublicPort: string,
    wsPtzPublicPort: string,
    orgIds: string[],

  ) {
    const data = {
      serverName,
      serverDescription,
      ipAddress,
      domain,
      port,
      hlsPublicPort,
      videoPublicPort,
      mjpegPublicPort,
      wsStreamPublicPort,
      wsPtzPublicPort,
      orgIds,
      rtmpPublicPort: ''
    }
    const url = this.generateUrlWithParams(this.serverUrls.commonById, serverId);
    const result = await this.put(url, data);
    // const result = await this.put(this.serverUrls.common, data);
    return result.data;
  }
  public async deleteServers(serverId: string) {
    const url = this.generateUrlWithParams(this.serverUrls.commonById, serverId);
    const result = await this.delete(url);
    return result.data;
  }

  public async GetResourceServers(serverId: string) {
    const url = this.generateUrlWithParams(this.serverUrls.getResource, serverId);
    const result = await this.get(url);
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
    isCreateNewUser?: number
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
      isCreateNewUser
    };
    const result = await this.post(this.userUrls.common, data);

    return result.data;
  }

  public async getAllUsers(asTree: boolean) {
    const query = {
      tree: +asTree,
    };
    const result = await this.get(this.userUrls.getAll, query);

    return result.data;
  }

  public async getUserByUsername(username: string) {
    const url = this.generateUrlWithParams(this.userUrls.commonWithUsername, username);
    const result = await this.get(url);

    return result.data;
  }

  public async changePassword(username: string, oldPassword: string, newPassword: string) {
    const data = {
      oldPassword: sha256(oldPassword),
      newPassword: sha256(newPassword),
    };
    const url = this.generateUrlWithParams(this.userUrls.changePassword, username);
    const result = await this.put(url, data);

    return result.data;
  }

  public async deleteUser(username: string) {
    const url = this.generateUrlWithParams(this.userUrls.commonWithUsername, username);
    const result = await this.delete(url);

    return result.data;
  }

  // ---------------------------------------- VIDEO APIS ----------------------------------------

  public async getPlaybackLink(cameraId: string, videoId: string) {
    const query = {
      id: videoId,
      ccid: cameraId,
    };
    const result = await this.get(this.videoUrlsCore2.getPlaybackLink, query);

    return result.data;
  }

  public async searchVideo(cameraId: string, offset?: number, limit?: number, startTime?: number, endTime?: number) {
    const query = {
      cameraId,
      offset,
      limit,
      startTime,
      endTime,
    };
    const result = await this.get(this.videoUrls.search, query);

    return result.data;
  }

  // ---------------------------------------- WEBSOCKET STREAM APIS ----------------------------------------

  public async activateWs(cameraId: string) {
    const data = {
      cameraId,
    };
    const result = await this.post(this.webSocketStreamUrls.activate, data);

    return result.data;
  }

  public async deactivateWs(cameraId: string) {
    const data = {
      cameraId,
    };
    const result = await this.post(this.webSocketStreamUrls.deactivate, data);

    return result.data;
  }

  public async startWs(cameraId: string) {
    const data = {
      cameraId,
    };
    const result = await this.post(this.webSocketStreamUrls.start, data);

    return result.data;
  }

  public async stopWs(cameraId: string) {
    const data = {
      cameraId,
    };
    const result = await this.post(this.webSocketStreamUrls.stop, data);

    return result.data;
  }
  // ---------------------------------------- LOG ----------------------------------------
  public async getAllLogged() {
    const result = await this.get(this.loggedUrls.getAll);
    // console.log(result);
    return result.data;
  }

  public async getLoggedBySesion(sessionId: string) {
    const url = this.generateUrlWithParams(this.loggedUrls.getById, sessionId);
    const result = await this.get(url);
    return result.data;
  }

  public async getViTri(url: string) {
    const result = await this.get(url);
    return result.data;
  }

  public async getSendMjpegLink(ccid: string, input: string) {
    let url = this.generateUrlWithParams(this.linkUrl, ccid);
    url = url + input;
    console.log(url);
    try {
      return await this.post(url, '');
    } catch (error) {
      console.log(error)
      return JSON.stringify(error);
    }
  }
  // getPlayMejpegLink(ccid) {
  //   return `http://localhost:1111/get_mjpeg/${ccid}`
  // }


  /************************************************************************************************
   *                                          PRIVATE REGION
   ************************************************************************************************/

  /**
   * @param url {string}
   * @param query {any} { key1: value1, key2: value2, ... }
   * @returns Response body.
   */
  private async get(url: string, query: any = null) {
    if (query) {
      url += this.generateQueryString(query);
    }
    try {
      let res = await this.axiosCaller.get(url, this.getBearerHeader());
      // console.log(res)
      return res
    } catch (error) {
      const loi = JSON.parse(JSON.stringify(error)).status
      if (loi === 403) {
        this.auth.clearCache();
        this.ser.showInfo('Hết thời hạn trong chương trình, đề nghị đăng nhập lại!');
        this.router.navigate(['login']);
      }
    }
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

  public exportAsExcelFilerRoad(
    reportHeading: string,
    headersArray: any[],
    json: any[],
    excelFileName: string,
    sheetName: string,
  ) {
    const header = headersArray;
    const data = json;
    // create workbook and worksheet
    const workbook = new Workbook();
    workbook.creator = 'Snippet Coder';
    workbook.lastModifiedBy = 'SnippetCoder';
    workbook.created = new Date();
    workbook.modified = new Date();
    const worksheet = workbook.addWorksheet(sheetName);






    worksheet.addRow([]);

    worksheet.addRow([]);
    worksheet.mergeCells('A1:' + this.numToAlpha(header.length - 1) + '2');
    worksheet.getCell('A1').value = reportHeading;
    worksheet.getCell('A1').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getCell('A1').font = { size: 15, bold: true };


    const headerRow = worksheet.addRow(header);
    // const subheaderRow = worksheet.addRow(subheader);

    worksheet.getColumn('D').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('E').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('F').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('G').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('H').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('I').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('J').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('K').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('M').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('N').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };

    worksheet.properties.outlineLevelCol = 2; worksheet.properties.defaultRowHeight = 15;

    headerRow.eachCell((cell, index) => {
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'C0C0C0C0' },
        bgColor: { argb: 'FF0000FF' }
      };
      cell.border = { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } };
      cell.font = { size: 12, bold: true };
      cell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };

      worksheet.getColumn(index).width = header[index - 1].length < 20 ? 20 : header[index - 1].length;
    });

    // get all columns from JSON
    let columnsArray: any[];
    for (const key in json) {
      if (json.hasOwnProperty(key)) {
        columnsArray = Object.keys(json[key]);
      }
    }
    // Add Data and Conditional Formatting
    data.forEach((element: any) => {
      const eachRow = [];
      columnsArray.forEach((column) => {
        eachRow.push(element[column]);
      });
      if (element.isDeleted === 'Y') {
        const deletedRow = worksheet.addRow(eachRow);
        deletedRow.eachCell((cell) => {
          cell.font = { name: 'Calibri', family: 4, size: 11, bold: false, strike: true };
        });
      } else {
        const borderrow = worksheet.addRow(eachRow);
        borderrow.eachCell((cell) => {
          cell.border = { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } };
          if (cell.address.indexOf('C') !== -1) {
            cell.alignment = { wrapText: true, horizontal: 'left', vertical: 'middle' };
          } else {
            cell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
          }
        });
      }
    });



    // Save Excel File
    workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
      const blob = new Blob([data], { type: EXCEL_TYPE });
      fs.saveAs(blob, excelFileName + EXCEL_EXTENSION);
    });
  }

  public exportAsExcelFilerKhuonMat(
    reportHeading: string,
    headersArray: any[],
    json: any[],
    excelFileName: string,
    sheetName: string,
  ) {
    const header = headersArray;
    const data = json;
    // create workbook and worksheet
    const workbook = new Workbook();
    workbook.creator = 'Snippet Coder';
    workbook.lastModifiedBy = 'SnippetCoder';
    workbook.created = new Date();
    workbook.modified = new Date();
    const worksheet = workbook.addWorksheet(sheetName);






    worksheet.addRow([]);

    worksheet.addRow([]);
    worksheet.mergeCells('A1:' + this.numToAlpha(header.length - 1) + '2');
    worksheet.getCell('A1').value = reportHeading;
    worksheet.getCell('A1').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getCell('A1').font = { size: 15, bold: true };


    const headerRow = worksheet.addRow(header);
    // const subheaderRow = worksheet.addRow(subheader);

    worksheet.getColumn('D').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('E').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('F').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('G').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('H').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('I').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('J').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('K').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('M').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    worksheet.getColumn('N').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };

    worksheet.properties.outlineLevelCol = 2; worksheet.properties.defaultRowHeight = 15;

    headerRow.eachCell((cell, index) => {
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'C0C0C0C0' },
        bgColor: { argb: 'FF0000FF' }
      };
      cell.border = { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } };
      cell.font = { size: 12, bold: true };
      cell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };

      worksheet.getColumn(index).width = header[index - 1].length < 20 ? 20 : header[index - 1].length;
    });

    // get all columns from JSON
    let columnsArray: any[];
    for (const key in json) {
      if (json.hasOwnProperty(key)) {
        columnsArray = Object.keys(json[key]);
      }
    }
    // Add Data and Conditional Formatting
    data.forEach((element: any) => {
      const eachRow = [];
      columnsArray.forEach((column) => {
        eachRow.push(element[column]);
      });
      if (element.isDeleted === 'Y') {
        const deletedRow = worksheet.addRow(eachRow);
        deletedRow.eachCell((cell) => {
          cell.font = { name: 'Calibri', family: 4, size: 11, bold: false, strike: true };
        });
      } else {
        const borderrow = worksheet.addRow(eachRow);
        borderrow.eachCell((cell) => {
          cell.border = { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } };
          if (cell.address.indexOf('C') !== -1) {
            cell.alignment = { wrapText: true, horizontal: 'left', vertical: 'middle' };
          } else {
            cell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
          }
        });
      }
    });



    // Save Excel File
    workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
      const blob = new Blob([data], { type: EXCEL_TYPE });
      fs.saveAs(blob, excelFileName + EXCEL_EXTENSION);
    });
  }

  private numToAlpha(num: number) {
    let alpha = '';
    for (; num >= 0; num = parseInt((num / 26).toString(), 10) - 1) {
      alpha = String.fromCharCode(num % 26 + 0x41) + alpha;
    }

    return alpha;
  }


  public async updateFace(
    data: any
  ) {

    const result = await this.put(this.faceUrls.common, data);

    return result.data;
  }

  public async deleteFace(
    face: any
  ) {
    const url = await this.generateUrlWithParams(this.faceUrls.commonById, face.id);
    const result = await this.delete(url);
    return result.data;
  }

  public async addFace(
    data: any
  ) {

    const result = await this.post(this.faceUrls.common, data);

    return result.data;
  }

  public async getListFace() {
    const url = await this.generateUrlWithParams(this.faceUrls.getAll);
    const result = await this.get(url);

    return result.data;
  }
  private generateUrlWithQuery(url: string, query: any): string {
    if (!query) return url;

    const queryString = new URLSearchParams(query).toString();
    const joinChar = url.includes('?') ? '&' : '?';

    return `${url}${joinChar}${queryString}`;
  }

  // public async registerFace(image: any) {
  //   try {
  //     // const result = await this.axiosCaller.post('http://10.70.39.40:90/dossiers/', {
  //     //   "active": true,
  //     //   "name": "Nhan",
  //     //   "comment": "test",
  //     //   "dossier_lists": ["it20000"],
  //     //   "meta": {}
  //     // }, this.getBearerHeader(null));

  //     var formData = new FormData();
  //     formData.append("dossier", 'dossier_it20000_1716802924_248643');
  //     formData.append("create_from", 'detectionID');
  //     formData.append("source_photo",image);

  //     const result = await this.axiosCaller.post('http://10.70.39.40:90/dossier-faces/', formData, this.getBearerHeader(null));

  //   } catch (error) {
  //     const loi = JSON.parse(JSON.stringify(error)).status
  //     if (loi === 403) {
  //       this.auth.clearCache();
  //       this.ser.showInfo('Hết thời hạn trong chương trình, đề nghị đăng nhập lại!');
  //       this.router.navigate(['login']);
  //     }
  //   }

  //   return { success: true };
  // }


  public async registerFace(
    name: any,
    image: any
  ) {


    const result = await this.axiosCaller.post('http://localhost:8081/api/auth/face/registerFace', {
      "name": name,
      "image": image,
    }, this.getBearerHeader(null));

    return result;

  }

  public async removeFace(
    name: any,
  ) {


    const result = await this.axiosCaller.post('http://localhost:8081/api/auth/face/removeFace', {
      "name": name,
    }, this.getBearerHeader(null));

    return result;

  }

  public async updateJob(
    data: any
  ) {


    const result = await this.put(this.jobUrls.common, data);

    return result.data;
  }

  public async deleteJob(
    cameraId: any
  ) {
    const url = await this.generateUrlWithParams(this.jobUrls.commonById, cameraId);
    const result = await this.delete(url);
    return result.data;
  }

  public async addJob(
    data: any
  ) {


    console.log('addJob ', data);
    const result = await this.post(this.jobUrls.common, data);

    return result.data;
  }

  public async getListJob() {
    const url = await this.generateUrlWithParams(this.jobUrls.getAll);
    const result = await this.get(url);
    return result.data;
  }
}
