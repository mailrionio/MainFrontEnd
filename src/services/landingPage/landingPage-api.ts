import { DefaultResponse } from "../auth/auth-interface";
import { API } from "@/services/axios/axios";
import {
  CreateLandingPageDetailsPayload,
  CreateLandingPageFalseResponse,
  CreateLandingPageResponse,
  GetAllPagesResponse,
  GetPageTemplateResponse,
  LandingPageDetailsResponse,
  UpdateLandingPageDetailsPayload,
} from "./landingPage-interfaces";
import axios from "axios";

export async function createLandingPageAPI(
  pageName: string
): Promise<CreateLandingPageFalseResponse | CreateLandingPageResponse> {
  try {
    const { data } = await API.post(`/creates/pages`, { pageName });
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function createLandingPageDetailsAPI(
  payload: CreateLandingPageDetailsPayload
): Promise<LandingPageDetailsResponse> {
  try {
    const userToken = sessionStorage.getItem("userToken");
    const formData = new FormData();
    const canvasData = payload.canvasData || { styles: [], scripts: [] }
    formData.append("pageId", payload.pageId);
    formData.append("canvasData", JSON.stringify(canvasData));
    formData.append("assets", JSON.stringify(payload.assets));
    formData.append("styles", JSON.stringify(payload.styles));
    formData.append("pages", JSON.stringify(payload.pages));
    formData.append("content", JSON.stringify(payload.content));
    formData.append("symbols", JSON.stringify(payload.symbols));
    formData.append("dataSources", JSON.stringify(payload.dataSources));
    if (payload.screenshot) {
      formData.append("screenshot", payload.screenshot);
    }
    const { data } = await axios.post(`/creates/templates/pages`, formData, {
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

export async function updateLandingPageDetailsAPI(
  payload: UpdateLandingPageDetailsPayload
): Promise<LandingPageDetailsResponse> {
  try {
    const userToken = sessionStorage.getItem("userToken");
    const formData = new FormData();

    // Only append fields that have values
    Object.entries(payload).forEach(([key, value]) => {
      if (value === undefined || value === null) return;

      if (key === "screenshot" && value instanceof File) {
        formData.append(key, value);
      } else if (typeof value === "object") {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, value as any);
      }
    });

    formData.append("_method", "put");

    const { data } = await axios.post(
      `/templates/pages/${payload.pageId}/updates`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${userToken}`,
        },
      }
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function getAllLandingPagesAPI(currentPage: number): Promise<GetAllPagesResponse> {
  try {
    const { data } = await API.get(`/pages?page=${currentPage}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function getLandingPageTemplateAPI(
  pageID: string
): Promise<GetPageTemplateResponse> {
  try {
    const userToken = sessionStorage.getItem("userToken");
    const { data } = await axios.get(`/templates/pages/${pageID}`, {
      headers: {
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

export async function deleteLandingPageAPI(
  pageID: string
): Promise<DefaultResponse> {
  try {
    const { data } = await API.delete(`/pages/deletes/${pageID}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}
