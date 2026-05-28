interface Member {
  id: string;
  type: string;
  attributes: {
    name: string;
    email: string;
    default: string;
    marked_for_delete: null | string;
  };
}

export interface Organization {
  id: number;
  type: string;
  attributes: {
    hostname: string;
    organization: string;
    logo: string;
    default: number;
    created_date: string;
    verified_date: null | string;
    members: Array<Member>;
    members_count: number;
  };
}

export interface CreateOrganizationPayload {
  organization: string;
  hostname: string;
  logo: File;
}

export interface OrganizationResponse {
  accounts: Organization;
  message: string;
}

export interface GetAllOrganizationsResponse {
  accounts: Array<Organization>;
}

export interface AddUserToOrganizationPayload {
  email: string;
  alternate_email: string;
  name: string;
  password: string;
}

export interface AddUserToOrganizationResponse {
  account: Member;
  message: string;
}

export interface ToggleUsersMailDefaultPayload {
  email: string;
  status: string;
}

export interface ToggleUsersMailDefaultResponse {
  user: Member;
}

export interface GetAssociatedOrganizationResponse {
  accounts: Array<Member>;
}

export interface ToggleOrganizationStatusPayload {
  account: string;
  status: string;
}

export interface ToggleOrganizationStatusResponse {
  organizationId: number;
}
