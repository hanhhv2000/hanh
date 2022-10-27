export interface ICameraInfo {
  cameraId?: string;
  cameraDescription: string;
  serverId: string;
  organizationIds: string[];
  camGroupId: number;
  tag: string;
  ptz: {
    enable: number;
    config?: string;
  };
  subChannel?: {
    cameraId?: string;
    rtsp: string;
    codec: string;
    serverId: string;
    output?: {
      hls: {
        status: number;
        link: string;
      };
    };
  };
  input: {
    rtsp: string;
    codec: string;
  };
  output?: {
    hls?: {
      enable: number;
      config?: {
        codec: string;
        restreamType: string;
      };
      status?: number;
      link?: string;
    };
    file?: {
      enable: number;
      config?: {
        interval?: number;
        type?: string;
        codec: string;
        recordType: string;
        rate: string;
        size: string;
      };
      status?: number;
    };
    mjpeg?: {
      enable: number;
      config?: {
        size: string;
      };
      status?: number;
      link?: string;
    };
    rtsp?: {
      enable: number;
      config?: {
        restreamType?: string;
        codec: string;
      };
      status?: number;
      link?: string;
    };
    ws?: {
      enable: number;
      config?: {
        codec: string;
      };
      status?: number;
      link?: string;
    };
  };
}
