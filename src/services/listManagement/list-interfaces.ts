export interface CreateListPayload {
  title: string;
  organization: string;
}

export interface ViewOrganizationListsResponse {
  data: Array<{
    id: string;
    type: string;
    attributes: {
      campaign_title: string;
      organization: string;
      number_of_contacts: number;
      created_on: string;
      updated_on: string;
    };
  }>;
  links: {
    first: string;
    last: string;
    prev: null | string;
    next: null | string;
  };
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    links: {
      url: null | string;
      label: string;
      active: boolean;
    }[];
    path: string;
    per_page: number;
    to: number;
    total: number;
  };
}

export interface AddContactsManuallyPayload {
  name: string;
  email: string;
  lists: string;
}

export interface AddContactViaExcelUploadPayload {
  excel: File;
  email: string;
  lists: string;
}

interface List {
  id: string;
  type: string;
  attributes: {
    list: string;
    name: string;
    email: string;
    custom_fields: [];
    created_on: string;
    updated_on: string;
  };
}

export interface ShowListContactResponse {
  campaign_lists: List[];
}
