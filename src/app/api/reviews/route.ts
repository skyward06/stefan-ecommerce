import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin, checkUserLoggedIn } from "../check-user-role";
import { reviewValidationSchema } from "./schema";
import { ReviewPayload } from "./types";
import {
  createReview,
  getAllReviews,
  findProductById,
  findUserOrderByProductId,
  findReviewByUserIdAndProductId
} from "./services";

export async function POST(req: Request) {
  try {
    const [user, body] = await Promise.all([
      checkUserLoggedIn(),
      req.json() as Promise<ReviewPayload>
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = reviewValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { comment, productId, rating } = validation.data;

    // CHECK PRODUCT EXISTENCE, PREVIOUS REVIEW, AND ORDER HISTORY IN PARALLEL
    const [product, existingReview, userOrder] = await Promise.all([
      findProductById(productId),
      findReviewByUserIdAndProductId(user.id!, productId),
      findUserOrderByProductId(user.id!, productId)
    ]);

    if (!product) {
      throw new APIError("Product not found!", 404);
    }

    if (!userOrder) {
      throw new APIError(
        "You can only review products you have purchased and delivered!",
        403
      );
    }

    if (existingReview) {
      throw new APIError("Review already given!", 400);
    }

    await createReview({
      rating,
      comment,
      productId,
      userId: user.id!
    });

    return Response.json({ message: "Review created successfully!" }, { status: 201 });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET() {
  try {
    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const reviews = await getAllReviews();
    return Response.json(reviews);
  } catch (error) {
    return handleAPIError(error);
  }
}
