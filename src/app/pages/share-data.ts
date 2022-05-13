export class ShareData {
    cols: number;
    rows: number;
    dashboard: Array<any>;
    playerConfig: Array<any>;
    complete: boolean;
}
export class Config_Cam {
    url: string;          //api/cameras/status?orgId=superorg
    videoID: string;      //api/cameras/all?orgId=superorg
    videoName: string;    //api/cameras/all?orgId=superorg
    isPlayback: boolean;  //false
    autoPlay: boolean;    //false
    autoRestart: boolean; //false
    service: string;      //hls
    isPTZ: boolean;
}
export class spiner_sig {
    signal: boolean;
}
export class resize_scr {
    tinhieu: boolean;
}
export class change_icon {
    sigchangeicon: boolean;
}
