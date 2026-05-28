export type BOX = "Sent" | "Spam" | "Drafts" | "Trash" | "Archive" | "INBOX";

export interface MailForm {
  to: Array<string>;
  subject: string;
  message: string;
  attachment?: File[];
  bcc?: string;
  cc?: string;
}

export interface Mail {
  to: Array<string>;
  from: string;
  date: string;
  subject: string;
  priority: number;
  uid: number;
  flagged: boolean;
  unread: boolean;
  answered: boolean;
  deleted: boolean;
  body: string;
  html: boolean;
  inline: boolean;
}

export interface ComposeMailPayload {
  orgID: string;
  mail: MailForm;
}

export interface AdminComposeMailPayload {
  orgID: string;
  userID?: string;
  mail: MailForm;
}

export interface GetMailBoxResponse {
  mailboxes: Array<BOX>;
}

export interface GetAdminMailsPayload {
  orgID: string;
  adminID: string;
  box: BOX;
}

export interface GetAdminMailsResponse {
  box: Array<Mail>;
}

export interface MarkMailAsReadResponse {
  message: string;
  mail: Record<string, boolean>;
}

export interface MoveMailPayload {
  orgId: string;
  box: string;
  mailId: string;
}

export interface MoveMultipleMailPayload {
  primaryMemberID: string;
  orgId: string;
  box: string;
  mailIds: string[];
}

export interface DeleteMailPayload {
  primaryMemberID: string;
  orgID: string;
  box: string;
  mailId: string;
}

export interface PermanentDeleteMailPayload {
  box: BOX;
  mailIds: Array<string>;
}

export interface markMailAsReadPayload {
  mark: boolean;
  box: BOX;
  mailUID: Array<number>;
}

export interface FlagMailPayload {
  orgID: string;
  userID: string;
  mailID: string;
}

export interface SaveDraftPayload {
  to: Array<string>;
  orgID: string;
  userID: string;
  subject?: string;
  message?: string;
  attachment?: File[];
}
