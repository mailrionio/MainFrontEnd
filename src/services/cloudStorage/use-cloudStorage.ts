import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { DefaultResponse } from "../auth/auth-interface";
import { toast } from "sonner";
import {
  getAllDocumentsAPI,
  moveDocumentToTrashAPI,
  restoreFromTrashAPI,
  getAllTrashedDocumentsAPI,
  getATrashedDocumentAPI,
  deleteDocumentPermanentlyAPI,
} from "./cloudStorage-api";
import {
  GetAllDocumentsResponse,
  GetADocumentResponse,
} from "./cloudStorage-interfaces";

// Get all documents
export const useGetAllDocuments = () => {
  return useQuery<GetAllDocumentsResponse, any>({
    queryKey: ["cloud-documents"],
    queryFn: getAllDocumentsAPI,
  });
};

// Upload document to cloud storage
export const useUploadDocument = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, File>({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      // Note: This would need a corresponding API function to be implemented
      // For now, we'll throw an error to indicate it's not implemented
      throw new Error("Document upload is not yet implemented");
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["cloud-documents"] });
      toast.success(data.message || "Document uploaded successfully");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to upload document"),
  });
};

// Move document to trash
export const useMoveDocumentToTrash = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, string>({
    mutationFn: (documentID: string) => moveDocumentToTrashAPI(documentID),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["cloud-documents"] });
      queryClient.invalidateQueries({ queryKey: ["trashed-documents"] });
      toast.success(data.message || "Document moved to trash");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to move document to trash"),
  });
};

// Restore document from trash
export const useRestoreFromTrash = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, string>({
    mutationFn: (documentID: string) => restoreFromTrashAPI(String(documentID)),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["cloud-documents"] });
      queryClient.invalidateQueries({ queryKey: ["trashed-documents"] });
      toast.success(data.message || "Document restored successfully");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to restore document"),
  });
};

// Get all trashed documents
export const useGetAllTrashedDocuments = () => {
  return useQuery<GetAllDocumentsResponse, any>({
    queryKey: ["trashed-documents"],
    queryFn: getAllTrashedDocumentsAPI,
  });
};

// Get a trashed document
export const useGetATrashedDocument = (documentID: string) => {
  return useQuery<GetADocumentResponse, any>({
    queryKey: ["trashed-document", documentID],
    queryFn: () => getATrashedDocumentAPI(documentID),
    enabled: !!documentID,
  });
};

// Delete document permanently
export const useDeleteDocumentPermanently = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, string>({
    mutationFn: (documentID: string) =>
      deleteDocumentPermanentlyAPI(documentID),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["trashed-documents"] });
      toast.success(data.message || "Document deleted permanently");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to delete document permanently"),
  });
};
