import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { DefaultResponse } from "../auth/auth-interface";
import {
  CreateSubdomainPayload,
  CreateSubdomainResponse,
  GetUserSubdomainResponse,
  GetASubdomainResponse,
} from "./subdomain-interfaces";
import { toast } from "sonner";
import {
  createSubdomainAPI,
  getUserSubdomainAPI,
  getASubdomainAPI,
  deleteSubdomainAPI,
} from "./subdomain-api";

// Create subdomain
export const useCreateSubdomain = () => {
  const queryClient = useQueryClient();
  return useMutation<CreateSubdomainResponse, any, CreateSubdomainPayload>({
    mutationFn: createSubdomainAPI,
    onSuccess: (data) => {
      // Only invalidate to sync after actual create
      queryClient.invalidateQueries({ queryKey: ["user-subdomains"] });
      toast.success(data.message || "Subdomain created successfully");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to create subdomain"),
  });
};

// Get all subdomains for the user (optimized caching)
export const useGetUserSubdomains = () => {
  return useQuery<GetUserSubdomainResponse, any>({
    queryKey: ["user-subdomains"],
    queryFn: getUserSubdomainAPI
  });
};

// Get a single subdomain by name
export const useGetASubdomain = (subdomain: string) => {
  return useQuery<GetASubdomainResponse, any>({
    queryKey: ["subdomain", subdomain],
    queryFn: () => getASubdomainAPI(subdomain),
    enabled: !!subdomain,
  });
};

// Delete a subdomain
export const useDeleteSubdomain = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, string>({
    mutationFn: deleteSubdomainAPI,
    onSuccess: (data) => {
      // Only invalidate on true backend delete
      queryClient.invalidateQueries({ queryKey: ["user-subdomains"] });
      toast.success(data.message || "Subdomain deleted successfully");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to delete subdomain"),
  });
};
