import prisma from "lib/prisma";
import { APIError, handleAPIError } from "lib/errors";
import { checkUserLoggedIn } from "../check-user-role";
// import { CreateOrderPayload, orderValidationSchema } from "./validation-schema";

// export async function POST(req: Request) {
//   try {
//     const user = await checkUserLoggedIn();

//     if (!user) {
//       return Response.json({ error: "Unauthorized Access!" }, { status: 401 });
//     }

//     const body: CreateOrderPayload = await req.json();
//     const validation = orderValidationSchema.safeParse(body);

//     if (!validation.success) {
//       const errors = validation.error.issues.map((issue) => issue.message);
//       return Response.json({ error: errors[0] }, { status: 400 });
//     }

//     const { address, items = [], nonce, totalAmount } = body || {};

//     const deliveryAddress = await prisma.address.findUnique({ where: { id: address } });

//     const { id } = await prisma.deliveryAddress.create({
//       data: {
//         name: deliveryAddress.name,
//         city: deliveryAddress.city,
//         phone: deliveryAddress.phone,
//         country: deliveryAddress.country,
//         zipCode: deliveryAddress.zipCode,
//         address: deliveryAddress.address
//       }
//     });

//     const createOrder = await prisma.order.create({
//       data: {
//         userId: user.id,
//         amount: totalAmount,
//         deliveryAddressId: id,
//         items: {
//           createMany: {
//             data: items.map((item) => ({
//               price: item.price,
//               productId: item.id,
//               quantity: item.qty,
//               variantId: item.variantId
//             }))
//           }
//         }
//       }
//     });

//     const transaction = await gateway.transaction.sale({
//       amount: `${totalAmount}`,
//       paymentMethodNonce: nonce,
//       options: { submitForSettlement: true }
//     });

//     await prisma.order.update({
//       where: { id: createOrder.id },
//       data: {
//         paymentStatus: "PAID",
//         payment: transaction.transaction.id,
//         paymentMethod: transaction.transaction.paymentInstrumentType
//       }
//     });

//     // DECREMENT PRODUCT QUANTITY
//     await prisma.$transaction(async (prisma) => {
//       const operations = items.map((item) => {
//         if (item.variantId) {
//           return prisma.productVariant.update({
//             where: { id: item.variantId },
//             data: {
//               quantity: {
//                 decrement: item.qty
//               }
//             }
//           });
//         } else {
//           return prisma.product.update({
//             where: { id: item.id },
//             data: {
//               quantity: {
//                 decrement: item.qty
//               }
//             }
//           });
//         }
//       });

//       await Promise.all(operations);
//     });

//     return Response.json({ message: "Order created successfully" }, { status: 201 });
//   } catch (error) {
//     return Response.json({ error: error.message }, { status: 500 });
//   }
// }

export async function GET(_: Request) {
  try {
    const user = await checkUserLoggedIn();

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const orders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" }
    });

    return Response.json(orders);
  } catch (error) {
    return handleAPIError(error);
  }
}
