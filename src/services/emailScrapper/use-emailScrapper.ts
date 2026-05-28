import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { searchPlacesAPI } from "./emailScrapper-api";
import {
  SearchPlacesPayload,
  SearchPlacesResponse,
} from "./emailScrapper-interfaces";

// Search places for email scraping
export const useSearchPlaces = () => {
  return useMutation<SearchPlacesResponse, any, SearchPlacesPayload>({
    mutationFn: searchPlacesAPI,
    onSuccess: (data) => {
      if (data.status === 200 || data.status === 201) {
        toast.success(`Found ${data.message.length} business leads`);
      } else {
        toast.error("No results found");
      }
    },
    onError: (err: any) => toast.error(err?.message || "Failed to search places"),
  });
};
