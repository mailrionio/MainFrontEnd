export interface CloudDocument {
  id: number;
  type: string;
  attributes: {
    user: string;
    name: string;
    cloud_url: string;
    size: string;
    type: string;
    date_created: string;
  };
}

export interface GetAllDocumentsResponse {
  message: Array<CloudDocument>;
}

export interface GetADocumentResponse {
  message: CloudDocument;
}
