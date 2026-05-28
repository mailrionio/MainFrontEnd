import { DefaultResponse } from "../auth/auth-interface";
import { API } from "@/services/axios/axios";
import {
  GetAllBuilderUploadResponse,
  GetBuilderUploadResponse,
} from "./builderUpload-interfaces";
import axios from "axios";

const userToken = sessionStorage.getItem("userToken");

// Upload a builder file
export const uploadBuilderFileAPI = async (
  payload: FormData
): Promise<GetAllBuilderUploadResponse> => {
  try {
    const { data } = await axios.post("/builders/upload", payload, {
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
};

// Get all builder uploads
export const getAllBuilderUploadAPI =
  async (): Promise<GetAllBuilderUploadResponse> => {
    try {
      const { data } = await API.get(`/builders/upload/fetches`);
      return data;
    } catch (error: any) {
      if (error.response && error.response.data) {
        throw error.response.data;
      }
      throw error;
    }
  };

// Get a single builder upload by ID
export const getABuilderUploadAPI = async (
  builderID: string
): Promise<GetBuilderUploadResponse> => {
  try {
    const { data } = await API.get(`/builders/upload/fetches/${builderID}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Delete a builder file
export const deleteBuilderFileAPI = async (
  builderID: string
): Promise<DefaultResponse> => {
  try {
    const { data } = await API.delete(`/builders/upload/deletes/${builderID}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};
