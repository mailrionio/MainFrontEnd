export interface SearchPlacesPayload {
  location: string;
  state: string;
  city: string;
}

export interface ScrapedData {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  website?: string;
  [key: string]: any;
}

export interface SearchPlacesResponse {
  message: ScrapedData[];
  status: number;
}
