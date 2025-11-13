import { cache } from "react";
import prisma from "lib/prisma";

export const getProduct = cache((slug: string) => {
  return prisma.product.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
      slug: true,
      price: true,
      rating: true,
      images: true,
      quantity: true,
      seoTitle: true,
      salePrice: true,
      categoryId: true,
      description: true,
      attributeIDs: true,
      attributeValueIDs: true,
      seoDescription: true,
      seoKeywords: true,
      variants: {
        select: {
          id: true,
          name: true,
          price: true,
          quantity: true,
          attributes: {
            select: {
              id: true,
              name: true,
              values: true
            }
          },
          attributeValues: {
            select: {
              id: true,
              value: true,
              attributeId: true
            }
          }
        }
      },
      attributes: {
        select: {
          id: true,
          name: true,
          values: true
        }
      },
      attributeValues: {
        select: {
          id: true,
          value: true,
          attributeId: true
        }
      },
      brand: {
        select: {
          name: true,
          slug: true
        }
      },
      shop: {
        select: {
          name: true,
          slug: true
        }
      },
      reviews: {
        select: {
          id: true,
          rating: true,
          comment: true,
          createdAt: true,
          user: {
            select: {
              image: true,
              lastName: true,
              firstName: true
            }
          }
        }
      }
    }
  });
});

export const getProductSlugs = cache(() => {
  return prisma.product.findMany({
    select: { slug: true }
  });
});
