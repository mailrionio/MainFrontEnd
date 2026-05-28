import { API } from "@/services/axios/axios";
import {
  DefaultResponse,
  LoginPayload,
  LoginResponse,
  RegisterFailureResponse,
  RegisterPayload,
  RegisterSuccessResponse,
  ResetPasswordPayload,
  UpdateUserAccountPayload,
  UpdateUserAlternateEmailPayload,
  VerifyPasswordResetCodePayload,
} from "./auth-interface";

export async function loginAPI(payload: LoginPayload): Promise<LoginResponse> {
  try {
    const { data } = await API.post(`/login`, payload);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function registerAPI(
  payload: RegisterPayload
): Promise<RegisterSuccessResponse | RegisterFailureResponse> {
  try {
    const { data } = await API.post(`/creates/users/accounts`, payload);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function verifyPasswordResetCodeAPI(
  payload: VerifyPasswordResetCodePayload
): Promise<unknown> {
  try {
    const { data } = await API.post(`/verifies/password/codes`, payload);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function resetPasswordAPI(
  payload: ResetPasswordPayload
): Promise<DefaultResponse> {
  try {
    const { data } = await API.post(`/resets/password`, payload);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function startPasswordResetAPI(
  email: string
): Promise<unknown> {
  try {
    const { data } = await API.post(`/initiates/password/reset`, { email });
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function deleteUserAccountAPI(
  userId: string
): Promise<DefaultResponse> {
  try {
    const { data } = await API.delete(`/deletes/users/accounts/${userId}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function updateUserAccountAPI(
  id: string,
  payload: UpdateUserAccountPayload
): Promise<unknown> {
  try {
    const { data } = await API.post(`/updates/users/accounts/${id}`, payload);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function updateUserAlternateEmailAPI(
  payload: UpdateUserAlternateEmailPayload
): Promise<DefaultResponse> {
  try {
    const { data } = await API.post(`/updates/alternate/email`, payload);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function restoreDeletedUserAccountAPI(
  userId: string
): Promise<DefaultResponse> {
  try {
    const { data } = await API.post(`/restores/users/accounts/${userId}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}
