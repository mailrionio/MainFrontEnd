import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { DefaultResponse } from "../auth/auth-interface";
import {
  GetAllBuilderUploadResponse,
  GetBuilderUploadResponse,
} from "./builderUpload-interfaces";
import { toast } from "sonner";
import {
  uploadBuilderFileAPI,
  deleteBuilderFileAPI,
  getAllBuilderUploadAPI,
  getABuilderUploadAPI,
} from "./builderUpload-api";

// Upload builder file
export const useUploadBuilderFile = () => {
  const queryClient = useQueryClient();
  return useMutation<GetAllBuilderUploadResponse, any, FormData>({
    mutationFn: uploadBuilderFileAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["builder-uploads"] });
      toast.success("File uploaded successfully");
    },
    onError: (err: any) => toast.error(err?.message || "Failed to upload file"),
  });
};

// Get all builder uploads
export const useGetAllBuilderUpload = () => {
  return useQuery<GetAllBuilderUploadResponse, any>({
    queryKey: ["builder-uploads"],
    queryFn: getAllBuilderUploadAPI,
  });
};

// Get a single builder upload by ID
export const useGetABuilderUpload = (builderID: string) => {
  return useQuery<GetBuilderUploadResponse, any>({
    queryKey: ["builder-upload", builderID],
    queryFn: () => getABuilderUploadAPI(builderID),
    enabled: !!builderID,
  });
};

// Delete builder file
export const useDeleteBuilderFile = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, string>({
    mutationFn: deleteBuilderFileAPI,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["builder-uploads"] });
      toast.success(data.message || "File deleted successfully");
    },
    onError: (err: any) => toast.error(err?.message || "Failed to delete file"),
  });
};
