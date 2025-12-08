export interface IUserInfo {
  userId?: string;
  email?: string;
  name?: string;
  phoneNumber?: string;
  orgId?: string;
  birthday?: string;
  token?: string;
  tokenExp?: number;
  roleIds?: string[];
  userData?: any;
  status?: string;
  rememberMe?: boolean;
  username: string;
  fullName: string;
  department: string;
  customerName: string;
  isAdmin: boolean,
  isSuperAdmin: boolean,
  cameraIds: string[];
  unit:string;
  refreshToken?:string
}
