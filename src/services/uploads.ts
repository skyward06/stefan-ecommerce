import apiClient from "lib/api";

interface Single {
  url: string;
  success: boolean;
}

interface Multiple {
  urls: string[];
  success: boolean;
}

export function fileUpload(data: FormData) {
  return apiClient.post<Single>("/uploads", data);
}

export function multipleFileUpload(data: FormData) {
  return apiClient.post<Multiple>("/uploads/multiple", data);
}
