import apiClient from "lib/api";

interface ReviewPayload {
  rating: number;
  comment: string;
  productId: string;
}

export interface Review {
  id: string;
  rating: number;
  comment: string;
  createdAt: Date;
  user: { id: string; name: string; image: string };
}

export function createReview(data: ReviewPayload) {
  return apiClient.post("/reviews", data);
}
