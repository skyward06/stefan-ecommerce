import prisma from "lib/prisma";

export async function findProductById(id: string) {
  return prisma.product.findUnique({
    where: { id },
    select: { id: true }
  });
}

export async function findUserOrderByProductId(userId: string, productId: string) {
  return prisma.order.findFirst({
    where: {
      userId,
      items: { some: { productId } },
      status: "DELIVERED" // ONLY ALLOW REVIEWS FOR DELIVERED ORDERS
    },
    select: { id: true }
  });
}

export async function findReviewByUserIdAndProductId(userId: string, productId: string) {
  return prisma.review.findFirst({
    where: { userId, productId },
    select: { id: true }
  });
}

export async function getAllReviews() {
  return prisma.review.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      userId: true,
      rating: true,
      comment: true,
      createdAt: true,
      productId: true
    }
  });
}

export async function createReview({
  rating,
  comment,
  productId,
  userId
}: {
  rating: number;
  userId: string;
  comment: string;
  productId: string;
}) {
  return prisma.$transaction(async (tx) => {
    const newReview = await tx.review.create({
      data: {
        userId,
        rating,
        comment,
        productId
      }
    });

    // COUNT AVG RATING FOR PRODUCT
    const productReviews = await tx.review.groupBy({
      by: ["productId"],
      where: { productId },
      _avg: { rating: true }
    });

    // UPDATE PRODUCT RATING AVERAGE
    if (productReviews.length > 0 && productReviews[0]._avg.rating !== null) {
      await tx.product.update({
        where: { id: productId },
        data: { rating: productReviews[0]._avg.rating }
      });
    }

    return newReview;
  });
}
