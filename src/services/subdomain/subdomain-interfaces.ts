import { IScreenShot } from "../campaign/campaign-interfaces";

interface Subdomain {
  id: number;
  type: string;
  attributes: {
    subdomain: string;
    pageId: string;
    createdDate: string;
    updatedDate: string;
    page: {
      id: number;
      type: string;
      attributes: {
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
        pages: Array<object>;
        dataSources: Array<any>;
        styles: Array<Object>;
        symbols: Array<any>;
        screenshot: IScreenShot | null;
        created_on: string;
        updated_on: string;
      };
    };
  };
}

export interface CreateSubdomainPayload {
  subdomain: string;
  page_id: string;
}

export interface CreateSubdomainResponse {
  message: string;
  subdomain: {
    id: number;
    type: string;
    attributes: {
      subdomain: string;
      pageId: string;
      user: {
        id: string;
        type: string;
        attributes: {
          name: string;
          email: string;
          default: string;
          marked_for_delete: null | string;
        };
      };
      createdDate: string;
      updatedDate: string;
    };
  };
}

export interface GetASubdomainResponse {
  subdomain: Subdomain;
}

export interface GetUserSubdomainResponse {
  subdomain: Array<Subdomain>;
}
