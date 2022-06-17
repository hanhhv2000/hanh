export interface ICameraInfo {
  cameraId: string;
  cameraDescription: string;
  serverId: string;
  organizationIds: string[];
  camGroupId: number;
  tag: string;
  ptz: {
    enable: number;
    config?: string;
  };
  input: {
    rtsp: string;
    codec: string;
  };
  output: {
    hls: {
      enable: number;
      config?: any;
      status?: number;
      link?: string;
    };
    file: {
      enable: number;
      config?: {
        interval?: number;
        type?: string;
      };
      status?: number;
    };
    ws: {
      enable: number;
      config?: any;
      status?: number;
      link?: string;
    };
  };
}
