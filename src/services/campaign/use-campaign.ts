import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { DefaultResponse } from "../auth/auth-interface";
import {
  CampaignPayload,
  SaveCampaignResponse,
  PublishCampaignResponse,
  ViewCampaignResponse,
  ShowCampaignIndexPayload,
  ShowCampaignIndexResponse,
  GetBlastStatsResponse,
  GetBlastStatsDetailsRespose,
  CampaignUpdatePayload,
  GetCampaignClicksResponse,
  GetAllCampaignStatsResponse,
  DuplicateCampaignResponse,
} from "./campaign-interfaces";
import { toast } from "sonner";
import {
  saveCampaignAPI,
  publishCampaignAPI,
  viewCampaignsAPI,
  showCampaignIndexAPI,
  deleteCampaignAPI,
  getBlastStatsAPI,
  getBlastStatsDetailsAPI,
  updateCampaignAPI,
  getCampaignClicksAPI,
  getAllCampaignStatsAPI,
  duplicateCampaignAPI,
} from "./campaign-api";

// Save campaign
export const useSaveCampaign = () => {
  return useMutation<SaveCampaignResponse, any, CampaignPayload>({
    mutationFn: saveCampaignAPI,
    onSuccess: () => {
      toast.success("Campaign created successfully");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to save campaign"),
  });
};

// Update campaign
export const useUpdateCampaign = () => {
  const queryClient = useQueryClient();
  return useMutation<SaveCampaignResponse, any, CampaignUpdatePayload>({
    mutationFn: updateCampaignAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      toast.success("Campaign updated successfully");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to update campaign"),
  });
};

// Publish campaign
export const usePublishCampaign = () => {
  const queryClient = useQueryClient();
  return useMutation<PublishCampaignResponse, any, CampaignPayload>({
    mutationFn: publishCampaignAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      toast.success("Campaign published successfully");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to publish campaign"),
  });
};

// View all campaigns for an organization
export const useViewCampaigns = (
  organizationId: string,
  currentPage: number,
  filter?: "published" | "saved"
) => {
  return useQuery<ViewCampaignResponse, any>({
    queryKey: ["campaigns", organizationId, currentPage, filter || "all"],
    queryFn: () => viewCampaignsAPI(organizationId, currentPage, filter),
    enabled: Boolean(organizationId && currentPage >= 0),
  });
};

// Show campaign index (details)
export const useShowCampaignIndex = (payload: ShowCampaignIndexPayload) => {
  return useQuery<ShowCampaignIndexResponse, any>({
    queryKey: [
      "campaign-index",
      payload?.organization_id,
      payload?.campaign_id,
    ],
    queryFn: () =>
      payload
        ? showCampaignIndexAPI(payload)
        : Promise.reject("No payload provided"),
    enabled: !!payload?.organization_id && !!payload?.campaign_id
  });
};

// Delete campaign
export const useDeleteCampaign = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, string>({
    mutationFn: deleteCampaignAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      toast.success("Campaign deleted successfully");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to delete campaign"),
  });
};

// Get blast stats for an organization
export const useGetBlastStats = (organizationId: string) => {
  return useQuery<GetBlastStatsResponse, any>({
    queryKey: ["blast-stats", organizationId],
    queryFn: () => getBlastStatsAPI(organizationId),
    enabled: !!organizationId,
  });
};

// Get blast stats details (bounced) for an organization
export const useGetBlastStatsDetails = (organizationId: string) => {
  return useQuery<GetBlastStatsDetailsRespose, any>({
    queryKey: ["blast-stats-details", organizationId],
    queryFn: () => getBlastStatsDetailsAPI(organizationId),
    enabled: !!organizationId,
  });
};

// Get all campaign stats
export const useGetAllCampaignStats = (organizationID: string, page: number = 1) => {
  return useQuery<GetAllCampaignStatsResponse, any>({
    queryKey: ["all-campaign-stats", page],
    queryFn: () => getAllCampaignStatsAPI(organizationID, page),
    enabled: !!organizationID,
  });
};

// Get campaign clicks
export const useGetCampaignClicks = (campaignId: string) => {
  return useQuery<GetCampaignClicksResponse, any>({
    queryKey: ["campaign-clicks", campaignId],
    queryFn: () => getCampaignClicksAPI(campaignId),
    enabled: !!campaignId,
  });
};

// Duplicate campaign
export const useDuplicateCampaign = () => {
  const queryClient = useQueryClient();
  return useMutation<DuplicateCampaignResponse, any, string>({
    mutationFn: duplicateCampaignAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      toast.success("Campaign duplicated successfully");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to duplicate campaign"),
  });
};
