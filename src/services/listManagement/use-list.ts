import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { DefaultResponse } from "../auth/auth-interface";
import { toast } from "sonner";
import {
  createListAPI,
  viewOrganizationListsAPI,
  addContactToListManuallyAPI,
  addContactViaExcelUploadAPI,
  showListContactAPI,
  deleteListAPI,
  deleteListContactAPI,
} from "./list-api";
import {
  CreateListPayload,
  ViewOrganizationListsResponse,
  AddContactsManuallyPayload,
  AddContactViaExcelUploadPayload,
  ShowListContactResponse,
} from "./list-interfaces";

// Create a new list
export const useCreateList = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, CreateListPayload>({
    mutationFn: createListAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["organization-lists"] });
      toast.success("List created successfully");
    },
    onError: (err: any) => toast.error(err?.message || "Failed to create list"),
  });
};

// View all lists for an organization (listId is organizationId)
export const useViewOrganizationLists = (organizationId: string) => {
  return useQuery<ViewOrganizationListsResponse, any>({
    queryKey: ["organization-lists", organizationId],
    queryFn: () => viewOrganizationListsAPI(organizationId),
    enabled: !!organizationId,
  });
};

// Add a contact to a list manually
export const useAddContactToListManually = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, AddContactsManuallyPayload>({
    mutationFn: addContactToListManuallyAPI,
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["list-contacts", variables.lists] });
      queryClient.invalidateQueries({ queryKey: ["organization-lists"] });
      toast.success(data.message || "Contact added manually");
    },
    onError: (err: any) => toast.error(err?.message || "Failed to add contact manually"),
  });
};

// Add contacts to a list via Excel upload
export const useAddContactViaExcelUpload = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, AddContactViaExcelUploadPayload>({
    mutationFn: addContactViaExcelUploadAPI,
    onSuccess: (data, variables) => {
      // Invalidate the specific list contacts query
      queryClient.invalidateQueries({ queryKey: ["list-contacts", variables.lists] });
      // Invalidate all organization-lists queries (will match any org ID)
      queryClient.invalidateQueries({ queryKey: ["organization-lists"] });
      toast.success(data.message || "Contacts uploaded via Excel");
    },
    onError: (err: any) => toast.error(err?.message || "Failed to upload contacts"),
  });
};

// Show all contacts in a list
export const useShowListContacts = (listId: string) => {
  return useQuery<ShowListContactResponse, any>({
    queryKey: ["list-contacts", listId],
    queryFn: () => showListContactAPI(listId),
    enabled: !!listId,
  });
};

// Delete a list
export const useDeleteList = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, string>({
    mutationFn: deleteListAPI,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["organization-lists"] });
      toast.success(data.message || "List deleted successfully");
    },
    onError: (err: any) => toast.error(err?.message || "Failed to delete list"),
  });
};

// Delete a contact from a list
export const useDeleteListContact = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, { listId: string; contactId: string }>({
    mutationFn: ({ listId, contactId }) => deleteListContactAPI(listId, contactId),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["organization-lists"] });
      queryClient.invalidateQueries({ queryKey: ["list-contacts", variables.listId] });
      toast.success(data.message || "Contact deleted from list");
    },
    onError: (err: any) => toast.error(err?.message || "Failed to delete contact from list"),
  });
};
