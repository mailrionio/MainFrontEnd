export interface Member {
  id: string;
  type: string;
  attributes: {
    name: string;
    email: string;
    default: string;
    marked_for_delete: null;
  };
}

export interface UserResp {
  id: string;
  name: string;
  email: string;
  alternate_email: string;
  to_be_deleted: boolean;
  deletion_date: string | null;
}

export interface SubAccount {
  id: string;
  name: string;
  email: string;
  organization: {
    id: number;
    hostname: string;
    organization: string;
    logo: string;
    default: number;
    created_date: string;
    verified_date: null;
    members: Member[];
    members_count: number;
  };
}

export interface Organisation {
  id: number;
  type: string;
  attributes: {
    hostname: string;
    organization: string;
    logo: string;
    default: number;
    created_date: string;
    verified_date: null;
    members: Member[];
    members_count: number;
  };
}

export interface User {
  id: string;
  type: string;
  attributes: {
    name: string;
    email: string;
    alternate_email: string;
    default: string;
    marked_for_delete: null;
  };
}

export interface DefaultResponse {
  message: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
  organization: Organisation[];
  message: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  alternate_email: string;
}

export interface RegisterFailureResponse {
  success: boolean;
  message: string;
  data: {
    email: string[];
    alternate_email: string[];
  };
}

export interface RegisterSuccessResponse {
  user: {
    id: string;
    type: string;
    attributes: {
      name: string;
      email: string;
      default: number;
      marked_for_delete: null | string;
    };
  };
}

export interface StartPasswordResetPayload {
  email: string;
}

export interface VerifyPasswordResetCodePayload {
  code: string;
  email: string;
}

export interface ResetPasswordPayload {
  password: string;
  password_confirmation: string;
  email: string;
}

export interface UpdateUserAccountPayload {
  id: string;
  data: Record<string, any>;
}

export interface UpdateUserAlternateEmailPayload {
  email: string;
  alternate_email: string;
}
