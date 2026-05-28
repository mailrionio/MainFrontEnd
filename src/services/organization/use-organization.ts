import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createOrganizationAPI,
  getOrganizationAPI,
  addUserToOrganizationAPI,
  deleteOrganizationAPI,
  toggleUsersMailDefaultAPI,
  verifyDomainAPI,
  getAllUserAssociatedToOrganizationAPI,
  toggleOrganizationStatusAPI,
  getAllOrganizationsAPI,
  AIGeneratorsAPI,
} from "./organization-api";
import {
  CreateOrganizationPayload,
  OrganizationResponse,
  AddUserToOrganizationPayload,
  AddUserToOrganizationResponse,
  ToggleUsersMailDefaultPayload,
  ToggleUsersMailDefaultResponse,
  ToggleOrganizationStatusPayload,
  ToggleOrganizationStatusResponse,
  GetAllOrganizationsResponse,
  GetAssociatedOrganizationResponse,
} from "./organization-interfaces";

// Create organization
export const useCreateOrganization = () => {
  const queryClient = useQueryClient();
  return useMutation<OrganizationResponse, any, CreateOrganizationPayload>({
    mutationFn: createOrganizationAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      toast.success("Organization created successfully");
    },
    onError: (err: any) => toast.error(err?.message || "Failed to create organization"),
  });
};

// Get a single organization
export const useGetOrganization = (organizationId: string) => {
  return useQuery<OrganizationResponse, any>({
    queryKey: ["organization", organizationId],
    queryFn: () => getOrganizationAPI(organizationId),
    enabled: !!organizationId,
  });
};

// Get all organizations
export const useGetAllOrganizations = () => {
  return useQuery<GetAllOrganizationsResponse, any>({
    queryKey: ["organizations"],
    queryFn: getAllOrganizationsAPI
  });
};

// Add user to organization
export const useAddUserToOrganization = (organizationId: string) => {
  const queryClient = useQueryClient();
  return useMutation<AddUserToOrganizationResponse, any, AddUserToOrganizationPayload>({
    mutationFn: (payload) => addUserToOrganizationAPI(payload, organizationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["organization-users", organizationId] });
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      toast.success("User added to organization");
    },
    onError: (err: any) => toast.error(err?.message || "Failed to add user to organization"),
  });
};

// Delete organization
export const useDeleteOrganization = () => {
  const queryClient = useQueryClient();
  return useMutation<any, any, string>({
    mutationFn: deleteOrganizationAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      toast.success("Organization deleted successfully");
    },
    onError: (err: any) => toast.error(err?.message || "Failed to delete organization"),
  });
};

// Toggle user's mail default status
export const useToggleUsersMailDefault = () => {
  const queryClient = useQueryClient();
  return useMutation<ToggleUsersMailDefaultResponse, any, ToggleUsersMailDefaultPayload>({
    mutationFn: toggleUsersMailDefaultAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["organization-users"] });
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      toast.success("User mail default status updated");
    },
    onError: (err: any) => toast.error(err?.message || "Failed to update user mail default status"),
  });
};

// Toggle organization status
export const useToggleOrganizationStatus = () => {
  const queryClient = useQueryClient();
  return useMutation<ToggleOrganizationStatusResponse, any, ToggleOrganizationStatusPayload>({
    mutationFn: toggleOrganizationStatusAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      toast.success("Organization status updated");
    },
    onError: (err: any) => toast.error(err?.message || "Failed to update organization status"),
  });
};

// Verify domain
export const useVerifyDomain = () => {
  return useMutation<any, any, string>({
    mutationFn: verifyDomainAPI,
    onSuccess: () => toast.success("Domain verified successfully"),
    onError: (err: any) => toast.error(err?.message || "Failed to verify domain"),
  });
};

// Get all users associated to an organization
export const useGetAllUserAssociatedToOrganization = (organizationId: string) => {
  return useQuery<GetAssociatedOrganizationResponse, any>({
    queryKey: ["organization-users", organizationId],
    queryFn: () => getAllUserAssociatedToOrganizationAPI(organizationId),
    enabled: !!organizationId,
  });
};

// Generate AI Prompt
export const useAIGenerators = () => {
  return useMutation<object, any, string>({
    mutationFn: (prompt: string) => AIGeneratorsAPI(prompt),
    onError: (err: any) => toast.error(err?.message || "AI Prompt failed"),
  });
};
