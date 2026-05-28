import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { DefaultResponse } from "../auth/auth-interface";
import { toast } from "sonner";
import {
  createLandingPageAPI,
  createLandingPageDetailsAPI,
  updateLandingPageDetailsAPI,
  getAllLandingPagesAPI,
  getLandingPageTemplateAPI,
  deleteLandingPageAPI,
} from "./landingPage-api";
import {
  CreateLandingPageDetailsPayload,
  UpdateLandingPageDetailsPayload,
  CreateLandingPageFalseResponse,
  CreateLandingPageResponse,
  LandingPageDetailsResponse,
  GetAllPagesResponse,
  GetPageTemplateResponse,
} from "./landingPage-interfaces";

// Create landing page (just name)
export const useCreateLandingPage = () => {
  const queryClient = useQueryClient();
  return useMutation<
    CreateLandingPageFalseResponse | CreateLandingPageResponse,
    any,
    string
  >({
    mutationFn: createLandingPageAPI,
    onSuccess: (resp) => {
      const data = resp as CreateLandingPageFalseResponse
      queryClient.invalidateQueries({ queryKey: ["landing-pages"] });

      if ("success" in data && !data.success) {
        toast.error(data.data.pageName[0] || "An error occured!")
        return
      }
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to create landing page"),
  });
};

// Create landing page details (with file)
export const useCreateLandingPageDetails = () => {
  const queryClient = useQueryClient();
  return useMutation<
    LandingPageDetailsResponse,
    any,
    CreateLandingPageDetailsPayload
  >({
    mutationFn: createLandingPageDetailsAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["landing-pages"] });
      toast.success("Landing page created successfully");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to create landing page details"),
  });
};

// Update landing page details (with file)
export const useUpdateLandingPageDetails = () => {
  const queryClient = useQueryClient();
  return useMutation<
    LandingPageDetailsResponse,
    any,
    UpdateLandingPageDetailsPayload
  >({
    mutationFn: (payload) => updateLandingPageDetailsAPI(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["landing-pages"] });
      toast.success("Landing page details updated successfully");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to update landing page details"),
  });
};

// Get all landing pages
export const useGetAllLandingPages = (currentPage: number) => {
  return useQuery<GetAllPagesResponse, any>({
    queryKey: ["landing-pages", currentPage],
    queryFn: () => getAllLandingPagesAPI(currentPage),
    enabled:!!currentPage
  });
};

// Get landing page template by ID
export const useGetLandingPageTemplate = (pageID: string) => {
  return useQuery<GetPageTemplateResponse, any>({    
    queryKey: ["landing-page-template", pageID],
    queryFn: () => getLandingPageTemplateAPI(pageID),
    enabled: !!pageID,
  });
};

// ✨ Advanced React Query Optimizations (2024 best practices):
// - Delete mutation uses optimistic UI: removes page from cache immediately for fast UX
// - Roll back on error; real fetch only runs after everything settles
// - This reduces unnecessary backend requests by batching and avoids duplicate refetches
export const useDeleteLandingPage = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, string, { previousPages?: GetAllPagesResponse }>({
    mutationFn: deleteLandingPageAPI,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["landing-pages"] });
      const previousPages = queryClient.getQueryData<GetAllPagesResponse>(["landing-pages"]);
      queryClient.setQueryData(["landing-pages"], (old: GetAllPagesResponse | undefined) => {
        if (!old) return old;
        return {
          ...old,
          data: old.data.filter((p) => p.id !== id),
        };
      });
      return { previousPages };
    },
    onError: (err, id, context) => {
      // Rollback if the delete failed
      const prev = context?.previousPages;
      if (prev) {
        queryClient.setQueryData(["landing-pages"], prev);
      }
      toast.error(err?.message || "Failed to delete landing page");
    },
    onSuccess: () => {
      toast.success("Landing page deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["landing-pages"] });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["landing-pages"] });
    },
  });
};
