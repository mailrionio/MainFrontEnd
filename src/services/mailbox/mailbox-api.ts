import { DefaultResponse } from "../auth/auth-interface";
import { API } from "@/services/axios/axios";
import axios from "axios";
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

// Compose a new mail
export const composeMailAPI = async (
  payload: ComposeMailPayload
): Promise<DefaultResponse> => {
  try {
    const userToken = sessionStorage.getItem("userToken");
    const orgID = payload.orgID;
    const mail = payload.mail;

    // Create FormData for multipart upload
    const formData = new FormData();
    formData.append("to", JSON.stringify(mail.to));
    formData.append("subject", mail.subject);
    formData.append("message", mail.message);

    if (mail.bcc) formData.append("bcc", mail.bcc);
    if (mail.cc) formData.append("cc", mail.cc);

    // Handle multiple attachments
    if (mail.attachment && mail.attachment.length > 0) {
      mail.attachment.forEach((file, index) => {
        formData.append(`attachments[]`, file);
      });
    }

    const { data } = await axios.post(
      `/mailboxes/sends/mails/${orgID}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${userToken}`,
        },
      }
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Admin compose a new mail
export const adminComposeMailAPI = async (
  payload: AdminComposeMailPayload
): Promise<DefaultResponse> => {
  try {
    const userToken = sessionStorage.getItem("userToken");
    const userID = payload.userID;
    const orgID = payload.orgID;
    const mail = payload.mail;

    // Create FormData for multipart upload
    const formData = new FormData();
    formData.append("to", JSON.stringify(mail.to));
    formData.append("subject", mail.subject);
    formData.append("message", mail.message);

    if (mail.bcc) formData.append("bcc", mail.bcc);
    if (mail.cc) formData.append("cc", mail.cc);

    // Handle multiple attachments
    if (mail.attachment && mail.attachment.length > 0) {
      mail.attachment.forEach((file) => {
        formData.append(`attachments[]`, file);
      });
    }

    const { data } = await axios.post(
      userID
        ? `/mailboxes/sends/mails/${orgID}/${userID}`
        : `/mailboxes/sends/mails/${orgID}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${userToken}`,
        },
      }
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Get mailbox
export const getMailboxAPI = async (
  mailID: string
): Promise<GetMailBoxResponse> => {
  try {
    const { data } = await API.get(`/all/mailboxes/${mailID}`);
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Get admin mails
export const getAdminMailsAPI = async (
  payload: GetAdminMailsPayload
): Promise<GetAdminMailsResponse> => {
  try {
    const orgID = payload.orgID;
    const adminID = payload.adminID;
    const box = payload.box;

    const { data } = await API.get(
      `/mailboxes/finds/${orgID}/${adminID}/${box}`
    );

    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Get User Mails
export const getUserMailsAPI = async (
  box: BOX,
  orgID: number,
): Promise<GetAdminMailsResponse> => {
  try {
    const { data } = await API.get(`/mailboxes/${orgID}/${box}`);

    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Move mail to trash
export const moveMailToTrashAPI = async ({
  orgId,
  box,
  mailId,
}: MoveMailPayload): Promise<DefaultResponse> => {
  try {
    const { data } = await API.delete(
      `/mailboxes/deletes/${orgId}/${box}/${mailId}`
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Move multiple mails to trash
export const moveMultipleMailToTrashAPI = async ({
  primaryMemberID,
  orgId,
  box,
  mailIds,
}: MoveMultipleMailPayload): Promise<DefaultResponse> => {
  try {
    const { data } = await API.delete(
      `mailboxes/deletes/${orgId}/${primaryMemberID}/${box}/${mailIds}`
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Delete mail forever
export const deleteMailForeverAPI = async ({
  primaryMemberID,
  orgID,
  box,
  mailId,
}: DeleteMailPayload): Promise<DefaultResponse> => {
  try {
    const { data } = await API.delete(
      `/mailboxes/deletes/${orgID}/${primaryMemberID}/${box}/${mailId}`
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

export const permanentDeleteMailAPI = async ({
  box,
  mailIds,
}: PermanentDeleteMailPayload): Promise<DefaultResponse> => {
  try {
    const { data } = await API.post(
      `/mailboxes/deletes/multi/1/${box}/messages`,
      {
        ids: JSON.stringify(mailIds),
        _method: "delete",
      }
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Empty mails
export const emptyMailsAPI = async (
  primaryMemberID: string,
  orgID: string,
  box: string
): Promise<DefaultResponse> => {
  try {
    const { data } = await API.delete(
      `/mailboxes/deletes/${orgID}/${primaryMemberID}/${box}`
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Mark mail as read
export const markMailAsReadAPI = async ({  
  box,
  mark,
  mailUID,
}: markMailAsReadPayload): Promise<MarkMailAsReadResponse> => {
  try {
    const { data } = await API.post(`/mailboxes/1/messages/${box}/seen`, {
      message_id: JSON.stringify(mailUID),
      mark: mark ? 0 : 1,
    });
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Flag mail
export const flagMailAPI = async ({
  orgID,
  userID,
  mailID,
}: FlagMailPayload): Promise<DefaultResponse> => {
  try {
    const { data } = await API.post(
      `/mailboxes/${orgID}/${userID}/flags/messages`,
      {
        message_id: mailID,
      }
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Unflag mail
export const unflagMailAPI = async ({
  orgID,
  userID,
  mailID,
}: FlagMailPayload): Promise<DefaultResponse> => {
  try {
    const { data } = await API.post(
      `/mailboxes/${orgID}/${userID}/unflags/messages`,
      {
        message_id: mailID,
      }
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};

// Save mail as draft
export const saveMailAsDraftAPI = async ({
  to,
  orgID,
  userID,
  subject,
  message,
  attachment,
}: SaveDraftPayload): Promise<DefaultResponse> => {
  try {
    // Create FormData for multipart upload
    const userToken = sessionStorage.getItem("userToken");
    const formData = new FormData();
    formData.append("to", JSON.stringify(to));
    if (subject) formData.append("subject", subject);
    if (message) formData.append("message", message);

    // Handle multiple attachments
    if (attachment && attachment.length > 0) {
      attachment.forEach((file, index) => {
        formData.append(`attachments[]`, file);
      });
    }

    const { data } = await axios.post(
      `/mailboxes/saves/mails/${orgID}/${userID}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${userToken}`,
        },
      }
    );
    return data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw error.response.data;
    }
    throw error;
  }
};
