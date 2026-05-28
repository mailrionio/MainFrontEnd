import { DefaultResponse } from "../auth/auth-interface";
import { API } from "@/services/axios/axios";
import {
  CreateSubdomainPayload,
  CreateSubdomainResponse,
  GetASubdomainResponse,
  GetUserSubdomainResponse,
} from "./subdomain-interfaces";

// Create a Subdomains
export const createSubdomainAPI = async (
  payload: CreateSubdomainPayload
): Promise<CreateSubdomainResponse> => {
  try {
    const { data } = await API.post("/subdomains/create", payload);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Get all Subdomains of A User
export const getUserSubdomainAPI =
  async (): Promise<GetUserSubdomainResponse> => {
    try {
      const { data } = await API.get(`/subdomains`);
      return data;
    } catch (error: any) {
      if (error.response && error.response.data) {
        throw error.response.data;
      }
      throw error;
    }
  };

// Get a single subdomain by subdomain name
export const getASubdomainAPI = async (
  subdomain: string
): Promise<GetASubdomainResponse> => {
  try {
    const { data } = await API.get(`/subdomains/${subdomain}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Delete a Subdomain
export const deleteSubdomainAPI = async (
  subdomain: string
): Promise<DefaultResponse> => {
  try {
    const { data } = await API.delete(`/subdomains/${subdomain}/removes`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};
