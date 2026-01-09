import { UserRole } from "@prisma/client";
import prisma from "lib/prisma";
import { auth } from "lib/auth";

import users from "./users.json";
import brands from "./brands.json";
import categories from "./categories.json";
import collections from "./collections.json";
import manufacturers from "./manufacturers.json";
import productAttributes from "./product-attributes.json";
import productAttributeValues from "./product-attribute-values.json";
import products from "./products.json";
import productVariants from "./product-variants.json";
import services from "./services.json";
import siteSettings from "./site-settings.json";
import socialLinks from "./social-links.json";
import categoryCollections from "./categories-collections.json";
import states from "./states.json";
import cities from "./cities.json";
import countries from "./countries.json";
import shippingMethods from "./shipping-methods.json";
import shippingRates from "./shipping-rates.json";
import shippingZones from "./shipping-zones.json";

const userData = users.map((user) => ({
  ...user,
  role: user.role as UserRole
}));

export async function GET() {
  try {
    // Only allow in development environment
    if (process.env.NODE_ENV !== "development") {
      return Response.json(
        { error: "Seeder is only available in development environment" },
        { status: 403 }
      );
    }

    // Require authentication
    const session = await auth();
    if (!session || !session.user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Require admin role
    if (session.user.role !== UserRole.ADMIN) {
      return Response.json(
        { error: "Forbidden: Admin access required" },
        { status: 403 }
      );
    }

    await prisma.brand.deleteMany();
    await prisma.category.deleteMany();
    await prisma.categoryCollection.deleteMany();
    await prisma.collection.deleteMany();
    await prisma.manufacturer.deleteMany();
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.payment.deleteMany();
    await prisma.productAttribute.deleteMany();
    await prisma.productAttributeValue.deleteMany();
    await prisma.productVariant.deleteMany();
    await prisma.product.deleteMany();
    await prisma.service.deleteMany();
    await prisma.siteSetting.deleteMany();
    await prisma.socialLink.deleteMany();
    await prisma.address.deleteMany();
    await prisma.user.deleteMany();
    await prisma.state.deleteMany();
    await prisma.city.deleteMany();
    await prisma.country.deleteMany();
    await prisma.shippingMethod.deleteMany();
    await prisma.shippingRate.deleteMany();
    await prisma.shippingZone.deleteMany();

    await prisma.user.createMany({ data: userData });
    await prisma.brand.createMany({ data: brands });
    await prisma.category.createMany({ data: categories });
    await prisma.categoryCollection.createMany({ data: categoryCollections });
    await prisma.collection.createMany({ data: collections });
    await prisma.manufacturer.createMany({ data: manufacturers });

    await prisma.productAttribute.createMany({ data: productAttributes });
    await prisma.productAttributeValue.createMany({ data: productAttributeValues });
    await prisma.productVariant.createMany({ data: productVariants });
    await prisma.product.createMany({ data: products });

    await prisma.service.createMany({ data: services });
    await prisma.siteSetting.createMany({ data: siteSettings });
    await prisma.socialLink.createMany({ data: socialLinks });

    await prisma.state.createMany({ data: states });
    await prisma.city.createMany({ data: cities });
    await prisma.country.createMany({ data: countries });
    await prisma.shippingMethod.createMany({ data: shippingMethods });
    await prisma.shippingRate.createMany({ data: shippingRates });
    await prisma.shippingZone.createMany({ data: shippingZones });

    return Response.json({ message: "Seed completed successfully" });
  } catch (error) {
    console.log(error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return Response.json({ error: errorMessage }, { status: 500 });
  }
}

// export async function GET() {
//   try {
//     const methods = await prisma.collection.findMany({});

//     return Response.json(methods);
//   } catch (error) {
//     const errorMessage = error instanceof Error ? error.message : "Unknown error";
//     return Response.json({ error: errorMessage }, { status: 500 });
//   }
// }
