export interface CreateListPayload {
  title: string;
  organization: string;
}

export type STATUS = "saved" | "Published";

export interface IScreenShot {
  id: number;
  type: string;
  name: string;
  user_id: string;
  src: string;
  size: string;
  createdDate: string;
}

export interface IViewCampaignData {
  id: string;
  type: string;
  attributes: {
    title: string;
    subject: string;
    created_on: string;
    updated_on: null | string;
    screenshot: null | IScreenShot;
    status: string;
  };
}

export interface ICampaignData {
  sender_id: string;
  sender_name: string;
  sender_email: string;
  sent_to: string | null;
  lists: string;
  excluded_lists: string;
  subject: string;
  content: string;
  title: string;
  status: string;
  email_builder: null | IEmailBuilder;
  screenshot: null | IScreenShot;
}

export interface IEmailBuilderAttributes {
  pageId: string;
  assets: Array<Object>;
  canvasData: {
    styles: Array<string>;
    scripts: Array<string>;
  };
  content: {
    html: string;
    css: string;
    headContent: string;
  };
  pages: Array<Object>;
  dataSources: Array<any>;
  styles: Array<any>;
  symbols: Array<any>;
  screenshot: IScreenShot | null;
  created_on: string;
  updated_on: string;
}

export interface IEmailBuilderAttributesOptional {
  pageId?: string;
  assets?: Array<Object>;
  canvasData?: {
    styles: Array<string>;
    scripts: Array<string>;
  };
  content?: {
    html: string;
    css: string;
    headContent: string;
  };
  pages?: Array<Object>;
  dataSources?: Array<any>;
  styles?: Array<any>;
  symbols?: Array<any>;
  screenshot?: IScreenShot | null;
  created_on?: string;
  updated_on?: string;
}

export interface IEmailBuilder {
  id: number;
  type: string;
  attributes: IEmailBuilderAttributes;
}

export interface CampaignPayload {
  name: string;
  subject: string;
  content: any;
  lists: Array<any>;
  exclude_lists: Array<any>;
  sender_name: string;
  sender_email: string;
  organization_id: string;
  campaign_id?: string;
  email_builder: {
    assets: Array<Object>;
    canvasData: {
      styles: Array<string>;
      scripts: Array<string>;
    };
    content: {
      html: string;
      css: string;
    };
    pages: Array<Object>;
    dataSources: Array<any>;
    styles: Array<any>;
    symbols: Array<any>;
  };
  screenshot: File;
  isBuilder: 0 | 1;
  schedule?: number;
  frequency?: "daily" | "weekly" | "monthly";
  selected_days?: string;
  send_time?: string;
  day_of_month?: string;
}

export interface CampaignUpdatePayload {
  name?: string;
  subject?: string;
  content?: string;
  lists?: Array<any>;
  exclude_lists?: Array<any>;
  sender_name?: string;
  sender_email?: string;
  organization_id?: string;
  email_builder?: IEmailBuilderAttributesOptional;
  campaign_id?: string;
  screenshot?: File;
  isBuilder?: number;
  organizationID: string;
  campaignID: string;
}

export interface SaveCampaignResponse {
  message: {
    id: string;
    type: string;
    attributes: {
      sender_id: string;
      sender_name: string;
      sender_email: string;
      sent_to: null | string;
      lists: string;
      excluded_lists: string;
      subject: string;
      content: string;
      title: string;
      status: string;
      screenshot: IScreenShot | null;
      email_builder: {
        id: number;
        type: string;
        attributes: IEmailBuilderAttributes;
      };
    };
  };
}

export interface PublishCampaignResponse {
  message: {
    id: string;
    type: string;
    attributes: {
      sender_id: string;
      sender_name: string;
      sender_email: string;
      sent_to: string;
      lists: string;
      excluded_lists: string;
      subject: string;
      content: string;
      title: string;
      status: string;
      screenshot: IScreenShot | null;
      email_builder: {
        id: number;
        type: string;
        attributes: IEmailBuilderAttributes;
      };
    };
  };
}

export interface ViewCampaignResponse {
  data: Array<{
    id: string;
    type: string;
    attributes: {
      title: string;
      subject: string;
      created_on: string;
      updated_on: string;
      screenshot: IScreenShot;
      status: STATUS;
    };
  }>;
  links: {
    first: string;
    last: string;
    prev: null | string;
    next: string;
  };
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    links: Array<{
      url: null | string;
      label: string;
      active: boolean;
    }>;
    path: string;
    per_page: number;
    to: number;
    total: number;
  };
}

export interface ShowCampaignIndexPayload {
  organization_id: string;
  campaign_id: string;
}

export interface ShowCampaignIndexResponse {
  message: {
    id: string;
    type: string;
    attributes: {
      sender_id: string;
      sender_name: string;
      sender_email: string;
      sent_to: null | string;
      lists: string;
      excluded_lists: string;
      subject: string;
      content: string;
      title: string;
      status: string;
      screenshot: IScreenShot | null;
      email_builder: {
        id: number;
        type: string;
        attributes: IEmailBuilderAttributes;
      };
    };
  };
}

export interface GetBlastStatsResponse {
  message: {
    batch: number;
    type: string;
    attributes: {
      delivered_count: number;
      bounced_count: number;
      failed_count: number;
      opened_count: number;
      total_count: number;
    };
  };
}

export interface GetBlastStatsDetailsRespose {
  message: Array<any>;
}

export interface GetAllCampaignStatsResponse {
  data: Array<{
    id: number;
    type: string;
    attributes: {
      campaign_name: string;
      campaign_list: Array<{
        id: string;
        title: string;
        account_id: number;
        created_at: string;
        updated_at: string;
      }>;
      campaign_id: string;
      organization: number;
      created_on: string;
      updated_on: string;
    };
  }>;
  links: {
    first: string;
    last: string;
    prev: string | null;
    next: string;
  };
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    links: Array<{
      url: string | null;
      label: string;
      active: number;
    }>;
    path: string;
    per_page: number;
    to: number;
    total: number;
  };
}

export interface GetCampaignClicksResponse {
  message: Array<{
    recipient: string;
    total_open: number;
    total_clicks: number;
    total_cta_clicks: number;
    total_unsubscribed_clicks: number;
    other_clicks: number;
    clicks: Array<{
      id: number;
      type: string;
      attributes: {
        campaign: string;
        organization: number;
        batch: number;
        tracking_pixel: string;
        clicks: null;
        type: string;
        count: number;
        has_delivered: boolean;
        has_opened: boolean;
        has_clicked: boolean;
      };
    }>;
  }>;
}

export interface DuplicateCampaignResponse {
  message: string;
  data: {
    id: string;
    type: string;
    attributes: {
      sender_id: string;
      sender_name: string;
      sender_email: string;
      sent_to: string | null;
      lists: string;
      excluded_lists: string;
      subject: string;
      content: string;
      title: string;
      status: string;
      screenshot: IScreenShot;
      attachments: Array<any>;
      email_builder: {
        id: number;
        type: string;
        attributes: {
          pageId: string;
          assets: Array<any>;
          canvasData: {
            styles: Array<any>;
            scripts: Array<any>;
          };
          content: {
            html: string;
            css: string;
          };
          pages: Array<any>;
          dataSources: Array<any>;
          styles: Array<any>;
          symbols: Array<any>;
          screenshot: IScreenShot | null;
          created_on: string;
          updated_on: string;
        };
      };
    };
  };
}
