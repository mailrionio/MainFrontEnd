import { IScreenShot } from "../campaign/campaign-interfaces";

interface Assets {
  type: string;
  src: string;
  unitDim: string;
  height: number;
  width: number;
  name: string;
}

export interface IPages {
  userId: string;
  pageId: string;
  pageName: string;
  screenshot: IScreenShot | null;
  createdDate: string;
  updatedDate: string;
}

interface Pages {
  frames: Array<{
    component: Array<Object>;
    id: string;
  }>;
  type: string;
  id: string;
}

interface CanvasData {
  styles: Array<string>;
  scripts: Array<string>;
}

export interface Content {
  html: string;
  css: string;
  headContent?: string;
}

interface Attribute {
  pageId: string;
  assets: Array<Assets | Omit<Assets, "name">>;
  canvasData: CanvasData;
  content: Content;
  pages: Array<Pages>;
  dataSources: [];
  styles: [];
  symbols: [];
  screenshot: IScreenShot | null;
  created_on: string;
  updated_on: string;
}

export interface CreateLandingPageFalseResponse {
  success: false;
  message: string;
  data: {
    pageName: Array<string>;
  };
}

export interface CreateLandingPageResponse {
  message: string;
  Pages: {
    id: string;
    type: string;
    attributes: {
      userId: string;
      pageName: string;
      screenshot: string;
      createdDate: string;
      updatedDate: string;
    };
  };
}

export interface CreateLandingPageDetailsPayload {
  pageId: string;
  canvasData: CanvasData;
  assets: Array<Assets | Omit<Assets, "name">>;
  styles: Array<any>;
  pages: Array<Pages>;
  content: Content;
  symbols: Array<any>;
  dataSources: Array<any>;
  screenshot: File;
}

export interface UpdateLandingPageDetailsPayload {
  pageId: string;
  canvasData?: CanvasData;
  assets?: Array<Assets | Omit<Assets, "name">>;
  styles?: Array<any>;
  pages?: Array<Pages>;
  content?: Content;
  symbols?: Array<any>;
  dataSources?: Array<any>;
  screenshot?: File;
}

export interface LandingPageDetailsResponse {
  message: string;
  Pages: {
    id: number;
    type: string;
    attributes: Attribute;
  };
}

export interface GetAllPagesResponse {
  data: Array<{
    id: string;
    type: string;
    attributes: {
      userId: string;
      pageName: string;
      screenshot: IScreenShot | null;
      createdDate: string;
      updatedDate: string;
    };
  }>;
  links: {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    links: Array<{
      url: string | null;
      label: string;
      active: boolean;
    }>;
    path: string;
    per_page: number;
    to: number;
    total: number;
  };
}

export interface GetPageTemplateResponse {
  data: {
    id: number;
    type: string;
    attributes: Attribute;
  };
}
