import { DefaultResponse } from "../auth/auth-interface";
import { API } from "@/services/axios/axios";
import {
  CampaignPayload,
  CampaignUpdatePayload,
  DuplicateCampaignResponse,
  GetAllCampaignStatsResponse,
  GetBlastStatsDetailsRespose,
  GetBlastStatsResponse,
  GetCampaignClicksResponse,
  PublishCampaignResponse,
  SaveCampaignResponse,
  ShowCampaignIndexPayload,
  ShowCampaignIndexResponse,
  ViewCampaignResponse,
} from "./campaign-interfaces";
import axios from "axios";

// Helper to convert CampaignPayload to FormData
function campaignPayloadToFormData(payload: CampaignPayload): FormData {
  const formData = new FormData();

  for (const [key, value] of Object.entries(payload)) {
    if (value === null) continue;

    if (["email_builder", "lists", "exclude_lists"].includes(key)) {
      formData.append(key, JSON.stringify(value));
    } else if (key === "screenshot" && value instanceof File) {
      formData.append(key, value);
    } else {
      formData.append(key, value as any);
    }
  }

  return formData;
}

// Helper to convert CampaignUpdatePayload to FormData (handles optional fields)
function campaignUpdatePayloadToFormData(
  payload: Omit<CampaignUpdatePayload, "organizationID" | "campaignID">
): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(payload)) {
    if (value === undefined || value === null) continue;
    if (["email_builder", "lists", "exclude_lists"].includes(key)) {
      formData.append(key, JSON.stringify(value));
    } else if (key === "screenshot" && value instanceof File) {
      formData.append(key, value);
    } else {
      formData.append(key, value as any);
    }
  }

  return formData;
}

export async function saveCampaignAPI(
  payload: CampaignPayload
): Promise<SaveCampaignResponse> {
  try {
    const userToken = sessionStorage.getItem("userToken");
    const formData = campaignPayloadToFormData(payload);
    const { data } = await axios.post(`/saves/campaign`, formData, {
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

export async function updateCampaignAPI(
  payload: CampaignUpdatePayload
): Promise<SaveCampaignResponse> {
  try {    
    const userToken = sessionStorage.getItem("userToken");
    const { organizationID, campaignID, ...rest } = payload;
    const formData = campaignUpdatePayloadToFormData(rest);
    formData.append("_method", "put");

    const { data } = await axios.post(
      `/updates/campaign/${organizationID}/${campaignID}`,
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

export async function publishCampaignAPI(
  payload: CampaignPayload
): Promise<PublishCampaignResponse> {
  try {
    const userToken = sessionStorage.getItem("userToken");
    const formData = campaignPayloadToFormData(payload);

    console.log("FORMDATA API ===> ", formData);

    const { data } = await axios.post(`/publishes/campaign`, formData, {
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

export async function viewCampaignsAPI(
  organizationId: string,
  currentPage: number = 1,
  filter?: "published" | "saved"
): Promise<ViewCampaignResponse> {
  try {
    const endpoint = filter
      ? `/views/campaign/${organizationId}?filter=${filter}&page=${currentPage}`
      : `/views/campaign/${organizationId}?page=${currentPage}`;
    const { data } = await API.get(endpoint);

    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function showCampaignIndexAPI(
  payload: ShowCampaignIndexPayload
): Promise<ShowCampaignIndexResponse> {
  const organizationId = payload.organization_id;
  const campaignId = payload.campaign_id;

  try {
    const { data } = await API.get(
      `/shows/campaign/${organizationId}/${campaignId}`
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function deleteCampaignAPI(
  campaignId: string
): Promise<DefaultResponse> {
  try {
    const { data } = await API.delete(`/removes/campaign/${campaignId}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function duplicateCampaignAPI(
  campaign: string
): Promise<DuplicateCampaignResponse> {
  try {
    const { data } = await API.post(`/duplicates/campaign`, { campaign });
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function getBlastStatsAPI(
  organizationID: string
): Promise<GetBlastStatsResponse> {
  try {
    const { data } = await API.get(`/campaign/mails/stats/${organizationID}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function getBlastStatsDetailsAPI(
  organizationID: string
): Promise<GetBlastStatsDetailsRespose> {
  try {
    const { data } = await API.get(
      `/campaign/mails/stats/${organizationID}/bounced`
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function getAllCampaignStatsAPI(organizationID: string, page: number = 1): Promise<GetAllCampaignStatsResponse> {
  try {
    const { data } = await API.get(`/campaign/tracks/${organizationID}/all?page=${page}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}

export async function getCampaignClicksAPI(campaignId: string): Promise<GetCampaignClicksResponse> {
  try {
    const { data } = await API.get(`/campaign/tracks/${campaignId}/stats`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
}
