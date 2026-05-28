import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { DefaultResponse } from "../auth/auth-interface";
import { toast } from "sonner";
import {
  composeMailAPI,
  adminComposeMailAPI,
  getMailboxAPI,
  getAdminMailsAPI,
  moveMailToTrashAPI,
  moveMultipleMailToTrashAPI,
  deleteMailForeverAPI,
  emptyMailsAPI,
  markMailAsReadAPI,
  flagMailAPI,
  unflagMailAPI,
  saveMailAsDraftAPI,
  getUserMailsAPI,
  permanentDeleteMailAPI,
} from "./mailbox-api";
import {
  ComposeMailPayload,
  AdminComposeMailPayload,
  MoveMailPayload,
  MoveMultipleMailPayload,
  DeleteMailPayload,
  FlagMailPayload,
  SaveDraftPayload,
  GetMailBoxResponse,
  GetAdminMailsResponse,
  GetAdminMailsPayload,
  BOX,
  PermanentDeleteMailPayload,
  markMailAsReadPayload,
  MarkMailAsReadResponse,
} from "./mailbox-interfaces";

// Compose mail
export const useComposeMail = () => {
  const queryClient = useQueryClient();

  return useMutation<DefaultResponse, any, ComposeMailPayload>({
    mutationFn: composeMailAPI,
    onSuccess: (data) => {
      toast.success(data.message || "Mail sent successfully");
      queryClient.invalidateQueries({ queryKey: ["user-mails"] });
    },
    onError: (err: any) => toast.error(err?.message || "Failed to send mail"),
  });
};

// Admin compose mail
export const useAdminComposeMail = () => {
  const queryClient = useQueryClient();

  return useMutation<DefaultResponse, any, AdminComposeMailPayload>({
    mutationFn: adminComposeMailAPI,
    onSuccess: (data) => {
      toast.success(data.message || "Mail sent successfully");
      queryClient.invalidateQueries({ queryKey: ["user-mails", "Sent"] });
      queryClient.invalidateQueries({ queryKey: ["mailbox"] });
      queryClient.invalidateQueries({ queryKey: ["admin-mails", "Sent"] });
    },
    onError: (err: any) => toast.error(err?.message || "Failed to send mail"),
  });
};

// Get mailbox
export const useGetMailbox = (mailID: string) => {
  return useQuery<GetMailBoxResponse, any>({
    queryKey: ["mailbox", mailID],
    queryFn: () => getMailboxAPI(mailID),
    enabled: !!mailID,
  });
};

// Get admin mails
export const useGetAdminMails = (
  payload: GetAdminMailsPayload & { enabled?: boolean }
) => {
  const { enabled: enabledOption, ...restPayload } = payload;
  return useQuery<GetAdminMailsResponse, any>({
    queryKey: [
      "admin-mails",
      restPayload.orgID,
      restPayload.adminID,
      restPayload.box,
    ],
    queryFn: () => getAdminMailsAPI(restPayload),
    enabled:
      enabledOption !== undefined
        ? enabledOption
        : !!restPayload.orgID && !!restPayload.adminID && !!restPayload.box,
  });
};

// Get admin mails
export const useGetUserMails = (box: BOX, orgID: number, options?: { enabled?: boolean }) => {
  return useQuery<GetAdminMailsResponse, any>({
    queryKey: ["user-mails", box],
    queryFn: () => getUserMailsAPI(box, orgID),
    enabled: options?.enabled !== undefined ? options.enabled : !!box,
    // Override global config to ensure fresh data when query key changes
    refetchOnMount: true,
    placeholderData: undefined, // Don't show previous data when switching mailboxes
  });
};

// Move mail to trash
export const useMoveMailToTrash = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, MoveMailPayload>({
    mutationFn: moveMailToTrashAPI,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["mailbox"] });
      queryClient.invalidateQueries({ queryKey: ["admin-mails"] });
      toast.success(data.message || "Mail moved to trash");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to move mail to trash"),
  });
};

// Move multiple mails to trash
export const useMoveMultipleMailToTrash = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, MoveMultipleMailPayload>({
    mutationFn: moveMultipleMailToTrashAPI,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["mailbox"] });
      queryClient.invalidateQueries({ queryKey: ["admin-mails"] });
      toast.success(data.message || "Mails moved to trash");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to move mails to trash"),
  });
};

// Delete mail forever
export const useDeleteMailForever = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, DeleteMailPayload>({
    mutationFn: deleteMailForeverAPI,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["mailbox"] });
      queryClient.invalidateQueries({ queryKey: ["admin-mails"] });
      toast.success(data.message || "Mail deleted permanently");
    },
    onError: (err: any) => toast.error(err?.message || "Failed to delete mail"),
  });
};

export const usePermanentDeleteMail = (showToast: boolean = true) => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, PermanentDeleteMailPayload>({
    mutationFn: permanentDeleteMailAPI,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["user-mails"] });
      queryClient.invalidateQueries({ queryKey: ["admin-mails"] });
      if (showToast) {
        toast.success(
          variables.box === "Trash" ? "Mail deleted permanently" : "Move to trash"
        );
      }
    },
    onError: (err: any) => {
      if (showToast) {
        toast.error(err?.message || "Failed to delete mail");
      }
    },
  });
};

// Empty mails
export const useEmptyMails = () => {
  const queryClient = useQueryClient();
  return useMutation<
    DefaultResponse,
    any,
    { primaryMemberID: string; orgID: string; box: string }
  >({
    mutationFn: ({ primaryMemberID, orgID, box }) =>
      emptyMailsAPI(primaryMemberID, orgID, box),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["mailbox"] });
      queryClient.invalidateQueries({ queryKey: ["admin-mails"] });
      toast.success(data.message || "Mailbox emptied");
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to empty mailbox"),
  });
};

// Mark mail as read
export const useMarkMailAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation<MarkMailAsReadResponse, any, markMailAsReadPayload>({
    mutationFn: markMailAsReadAPI,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["user-mails", variables.box],
      });
      queryClient.invalidateQueries({
        queryKey: ["admin-mails", variables.box],
      });
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to mark mail as read"),
  });
};

// Flag mail
export const useFlagMail = () => {
  return useMutation<DefaultResponse, any, FlagMailPayload>({
    mutationFn: flagMailAPI,
    onSuccess: (data) => toast.success(data.message || "Mail flagged"),
    onError: (err: any) => toast.error(err?.message || "Failed to flag mail"),
  });
};

// Unflag mail
export const useUnflagMail = () => {
  return useMutation<DefaultResponse, any, FlagMailPayload>({
    mutationFn: unflagMailAPI,
    onSuccess: (data) => toast.success(data.message || "Mail unflagged"),
    onError: (err: any) => toast.error(err?.message || "Failed to unflag mail"),
  });
};

// Save mail as draft
export const useSaveMailAsDraft = () => {
  const queryClient = useQueryClient();
  return useMutation<DefaultResponse, any, SaveDraftPayload>({
    mutationFn: saveMailAsDraftAPI,
    onSuccess: (data) => {
      toast.success("Mail saved as draft");
      queryClient.invalidateQueries({ queryKey: ["user-mails", "Drafts"] });
      queryClient.invalidateQueries({ queryKey: ["admin-mails", "Drafts"] });
    },
    onError: (err: any) =>
      toast.error(err?.message || "Failed to save mail as draft"),
  });
};
