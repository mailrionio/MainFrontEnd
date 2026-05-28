import { API } from "@/services/axios/axios";
import {
  SearchPlacesPayload,
  SearchPlacesResponse,
} from "./emailScrapper-interfaces";

// Search places for email scraping
export const searchPlacesAPI = async (
  payload: SearchPlacesPayload
): Promise<SearchPlacesResponse> => {
  try {
    const { data } = await API.post("/organizations/tools/scrappers", payload);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};
