export interface BuilderUploadData {
  id: number;
  type: string;
  user_id: string;
  name: string;
  src: string;
  size: string;
  createdDate: string;
}

export interface GetAllBuilderUploadResponse {
  data: Array<BuilderUploadData>;
}

export interface GetBuilderUploadResponse {
  data: BuilderUploadData;
}
