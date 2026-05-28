import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  validateSingleEmailAPI,
  getAllValidatedEmailsAPI,
  getSingleValidatedEmailAPI,
  deleteValidatedEmailAPI,
} from "./emailValidation-api";
import {
  ValidateSingleEmailResponse,
  GetAllValidatedEmailsResponse,
  GetSingleValidatedEmailResponse,
  ValidateMultipleEmailsPayload,
} from "./emailValidation-interfaces";
import { DefaultResponse } from "../auth/auth-interface";

// Validate single email
export const useValidateSingleEmail = () => {
  return useMutation<ValidateSingleEmailResponse, any, string>({
    mutationFn: validateSingleEmailAPI,
    onSuccess: (data) => {
      if (data.status === "success") {
        toast.success("Email is valid");
      } else {
        toast.error(`Email validation failed: ${data.message || "Unknown reason"}`);
      }
    },
    onError: (err: any) => toast.error(err?.message || "Failed to validate email"),
  });
};

// Validate multiple emails from file upload
export const useValidateMultipleEmailsFromFile = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, File>({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      // Note: This would need a corresponding API function to be implemented
      // For now, we'll throw an error to indicate it's not implemented
      throw new Error("Multiple email validation from file upload is not yet implemented");
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["validated-email-files"] });
      toast.success(data.message || "Email file uploaded and validation started");
    },
    onError: (err: any) => toast.error(err?.message || "Failed to upload email file for validation"),
  });
};


// Get all validated email files
export const useGetAllValidatedEmails = () => {
  return useQuery<GetAllValidatedEmailsResponse, any>({
    queryKey: ["validated-email-files"],
    queryFn: getAllValidatedEmailsAPI,
  });
};

// Get single validated email file details
export const useGetSingleValidatedEmail = (id: string) => {
  return useQuery<GetSingleValidatedEmailResponse, any>({
    queryKey: ["validated-email-file", id],
    queryFn: () => getSingleValidatedEmailAPI(id),
    enabled: !!id,
  });
};

// Delete validated email file
export const useDeleteValidatedEmail = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, string>({
    mutationFn: deleteValidatedEmailAPI,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["validated-email-files"] });
      toast.success(data.message || "Email file deleted successfully");
    },
    onError: (err: any) => toast.error(err?.message || "Failed to delete email file"),
  });
};
