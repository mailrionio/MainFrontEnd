export interface ValidateMultipleEmailsPayload {
  file: FormData;
}

interface Excel {
  id: number;
  type: string;
  attributes: {
    user: string;
    file_name: string;
    bad_excel_upload_file_url: string;
    good_excel_upload_file_url: string;
    bad_excel_percent: null;
    good_excel_percent: null;
    good_email_count: string;
    bad_email_count: string;
    total_email_upload: null;
    file_size: string;
    file_type: string;
    no_of_duplicates: string;
    date_created: string;
  };
}

export interface EmailValidationResult {
  email: string;
  isValid: boolean;
  reason?: string;
  [key: string]: any;
}

export interface ValidateSingleEmailResponse {
  message: string;
  status: string;
}

export interface ValidateMultipleEmailsResponse {
  message: EmailValidationResult[];
  status: number;
}

export interface ValidatedEmailFile {
  id: string;
  name: string;
  uploadDate: string;
  totalEmails: number;
  validEmails: number;
  invalidEmails: number;
  [key: string]: any;
}

export interface GetAllValidatedEmailsResponse {
  message: Array<Excel>;
}

export interface GetSingleValidatedEmailResponse {
  message: Excel;
}
