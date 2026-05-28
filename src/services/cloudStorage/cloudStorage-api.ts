import { DefaultResponse } from "../auth/auth-interface";
import { API } from "@/services/axios/axios";
import {
  GetADocumentResponse,
  GetAllDocumentsResponse,
} from "./cloudStorage-interfaces";

// Get all documents
export const getAllDocumentsAPI =
  async (): Promise<GetAllDocumentsResponse> => {
    try {
      const { data } = await API.get("/clouds/storages");
      return data;
    } catch (error: any) {
      if (error.response && error.response.data) {
        throw error.response.data;
      }
      throw error;
    }
  };

// Move document to trash
export const moveDocumentToTrashAPI = async (
  documentID: string
): Promise<DefaultResponse> => {
  try {
    const { data } = await API.delete(`/clouds/storages/trashes/${documentID}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Restore document from trash
export const restoreFromTrashAPI = async (
  docucmentID: string
): Promise<DefaultResponse> => {
  try {
    const { data } = await API.post(`/clouds/storages/restores/${docucmentID}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Get all trashed documents
export const getAllTrashedDocumentsAPI =
  async (): Promise<GetAllDocumentsResponse> => {
    try {
      const { data } = await API.get("/cloud/storages/trash");
      return data;
    } catch (error: any) {
      if (error.response && error.response.data) {
        throw error.response.data;
      }
      throw error;
    }
  };

// Get a trabshed document
export const getATrashedDocumentAPI = async (
  documentID: string
): Promise<GetADocumentResponse> => {
  try {
    const { data } = await API.get(`/clouds/storages/trashes/${documentID}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Delete document permanently
export const deleteDocumentPermanentlyAPI = async (
  documentID: string
): Promise<DefaultResponse> => {
  try {
    const { data } = await API.delete(`/clouds/storages/deletes/${documentID}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};
