import { DefaultResponse } from "../auth/auth-interface";
import { API } from "@/services/axios/axios";
import axios from "axios";
import {
  ValidateMultipleEmailsPayload,
  ValidateSingleEmailResponse,
  ValidateMultipleEmailsResponse,
  GetAllValidatedEmailsResponse,
  GetSingleValidatedEmailResponse,
} from "./emailValidation-interfaces";

// Validate single email
export const validateSingleEmailAPI = async (
  email: string
): Promise<ValidateSingleEmailResponse> => {
  try {
    const { data } = await API.post("/organizations/tools/emails/verifiers", {
      email,
    });
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Get all validated email files
export const getAllValidatedEmailsAPI =
  async (): Promise<GetAllValidatedEmailsResponse> => {
    try {
      const { data } = await API.get("/excel/clouds/uploads");
      return data;
    } catch (error: any) {
      if (error.response && error.response.data) {
        throw error.response.data;
      }
      throw error;
    }
  };

// Get single validated email file details
export const getSingleValidatedEmailAPI = async (
  id: string
): Promise<GetSingleValidatedEmailResponse> => {
  try {
    const { data } = await API.get(`/excel/clouds/uploads/${id}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Delete validated email file
export const deleteValidatedEmailAPI = async (
  id: string
): Promise<DefaultResponse> => {
  try {
    const { data } = await API.delete(`/excel/clouds/uploads/trashes/${id}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};
