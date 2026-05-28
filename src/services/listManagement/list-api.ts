import { DefaultResponse } from "../auth/auth-interface";
import { API } from "@/services/axios/axios";
import {
  AddContactsManuallyPayload,
  AddContactViaExcelUploadPayload,
  CreateListPayload,
  ShowListContactResponse,
  ViewOrganizationListsResponse,
} from "./list-interfaces";
import axios from "axios";

export async function createListAPI(
  payload: CreateListPayload
): Promise<DefaultResponse> {
  try {
    const { data } = await API.post(`/campaign/creates/lists`, payload);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function viewOrganizationListsAPI(
  organizationId: string
): Promise<ViewOrganizationListsResponse> {
  try {
    const { data } = await API.get(`/campaign/views/lists/${organizationId}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function addContactToListManuallyAPI(
  payload: AddContactsManuallyPayload
): Promise<DefaultResponse> {
  try {
    const { data } = await API.post(`/campaign/creates/manual`, payload);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function addContactViaExcelUploadAPI(
  payload: AddContactViaExcelUploadPayload
): Promise<DefaultResponse> {
  try {
    const userToken = sessionStorage.getItem("userToken");
    const formData = new FormData();
    formData.append("excel", payload.excel); // File
    formData.append("email", payload.email); // string
    formData.append("lists", payload.lists); // string

    const { data } = await axios.post(`/campaign/creates/uploads`, formData, {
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

export async function showListContactAPI(
  listId: string
): Promise<ShowListContactResponse> {
  try {
    const { data } = await API.get(`/campaign/shows/lists/${listId}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function deleteListAPI(listId: string): Promise<DefaultResponse> {
  try {
    const { data } = await API.delete(`/campaign/deletes/lists/${listId}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function deleteListContactAPI(
  listID: string,
  contactID: string
): Promise<DefaultResponse> {
  try {
    const { data } = await API.delete(
      `/campaign/deletes/contacts/${listID}/${contactID}`
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}
