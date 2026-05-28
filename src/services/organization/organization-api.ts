import { DefaultResponse } from "../auth/auth-interface";
import { API } from "@/services/axios/axios";
import {
  AddUserToOrganizationPayload,
  AddUserToOrganizationResponse,
  CreateOrganizationPayload,
  GetAllOrganizationsResponse,
  GetAssociatedOrganizationResponse,
  OrganizationResponse,
  ToggleOrganizationStatusPayload,
  ToggleOrganizationStatusResponse,
  ToggleUsersMailDefaultPayload,
  ToggleUsersMailDefaultResponse,
} from "./organization-interfaces";
import axios from "axios";

const userToken = sessionStorage.getItem("userToken");

export async function createOrganizationAPI(
  payload: CreateOrganizationPayload
): Promise<OrganizationResponse> {
  try {
    const formData = new FormData();
    formData.append("organization", payload.organization);
    formData.append("hostname", payload.hostname);
    formData.append("logo", payload.logo);

    const { data } = await axios.post(`/creates/smtp/accounts`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${userToken}`,
      },
    });

    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function getOrganizationAPI(
  organizationId: string
): Promise<OrganizationResponse> {
  try {
    const { data } = await API.get(`/smtp/accounts/${organizationId}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function addUserToOrganizationAPI(
  payload: AddUserToOrganizationPayload,
  organizationId: string
): Promise<AddUserToOrganizationResponse> {
  try {
    const { data } = await API.post(
      `/adds/users/accounts/${organizationId}`,
      payload
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function deleteOrganizationAPI(
  organizationId: string
): Promise<DefaultResponse> {
  try {
    const { data } = await API.delete(
      `/deletes/smtp/accounts/${organizationId}`
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function toggleUsersMailDefaultAPI(
  payload: ToggleUsersMailDefaultPayload
): Promise<ToggleUsersMailDefaultResponse> {
  try {
    const { data } = await API.post(`/toggles/users/status`, payload);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function verifyDomainAPI(
  domain: string
): Promise<DefaultResponse> {
  try {
    const { data } = await API.post(`/verifies/mxrecords`, { domain });
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function getAllUserAssociatedToOrganizationAPI(
  organizationId: string
): Promise<GetAssociatedOrganizationResponse> {
  try {
    const { data } = await API.get(`/all/users/accounts/${organizationId}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function toggleOrganizationStatusAPI(
  payload: ToggleOrganizationStatusPayload
): Promise<ToggleOrganizationStatusResponse> {
  try {
    const { data } = await API.post(`/toggles/accounts/status`, payload);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function getAllOrganizationsAPI(): Promise<GetAllOrganizationsResponse> {
  try {
    const { data } = await API.get(`/all/smtp/accounts`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function AIGeneratorsAPI(prompt: string): Promise<object> {
  try {
    const { data } = await API.post(`/users/ai/generators`, { prompt });
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}
