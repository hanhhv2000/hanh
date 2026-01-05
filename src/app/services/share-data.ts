export class ShareData {
    cols: number=0;
    rows: number=0;
    dashboard: Array<any> =[];
    playerConfig: Array<any>=[];
    complete: boolean=false;
}
export class Config_Cam {
    url: string='';          //api/cameras/status?orgId=superorg
    videoID: string='';      //api/cameras/all?orgId=superorg
    videoName: string='';    //api/cameras/all?orgId=superorg
    isPlayback: boolean=false;  //false
    autoPlay: boolean=false;    //false
    autoRestart: boolean=false; //false
    service: string ='';      //hls
    isPTZ: boolean =false;
}
export class spiner_sig {
    signal: boolean=false;
}
export class resize_scr {
    tinhieu: boolean =false;
}
export class change_icon {
    sigchangeicon: boolean=false;
}
export class share_layoutConfigCam {
    cols: number =0;
    rows: number=0;
    dashboard: Array<any>=[];
    playerConfig: Array<any>=[];
    Name: string='';
    Id: string='';
    status: boolean=false;
    codec: string='';
    restream: string='';
    //complete: boolean;
}
export class userInformation {
    username: string='';
    name: string='';
    phoneNumber: string='';
    email: string='';
    orgId: string='';
    roleIds: string[]=[];
    birthday: string='';
    userData: string='';
    status: string='';
}
export class User {
    firstName: string='';
    lastName: string='';
}
export class Preset {
    title?: string;
    data?: any;
    time?: number;
    btn_title?: string;
    shape?: string;
    shapeTitle?: string;
}
export type ConfirmType = 'confirm' | 'info' | 'success' | 'warning' | 'error';
export type AcceptType = 'primary' | 'success' | 'warning' | 'danger';
export interface ConfirmOptions {
    open?: boolean;
    title?: string;
    content?: string;
    acceptText?: string;
    acceptType?: AcceptType;
    cancelText?: string;
    confirmType?: ConfirmType;
    iconShape?: string;
    iconClass?: string;
}
export enum CameraStatusEnum {
    started = 0,
    running = 1,
    stopped = 2,
    scheduled = 3,
    unavaliable = 4
}
export class video {
    record_id?: string;
    tag?: string;
    created_time?: number;
    updated_time?: number;
    tagged_time?: number;
    available?: boolean;
    name?: string;
    video_id?: string;
    url_download?: string;
    url_ajax?: string;
}
export class fileCamList {
    cameraId: string='';
    offset?: number;
    limit?: number;
    startTime?: number;
    endTime?: number
}
export class dTimeVideo {
    isScrollable: boolean=false;
    isDisplayTimePickLabel: boolean=false;
    startTime: number=0
}
export class fileVideoList {
    record_id: string='';
    start_time?: number;
    end_time?: number;
    created_time?: number;
    name?: string;
    video_id?: string;
    url_download?: string;
    url_ajax?: string;
}
