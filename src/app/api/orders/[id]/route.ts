import { OrderStatus } from "@prisma/client";
import prisma from "lib/prisma";
import { isObjectId } from "lib/validators";
import { APIError, handleAPIError } from "lib/errors";
import { IDParams } from "app/api/types";
import { checkIsAdmin, checkUserLoggedIn } from "app/api/check-user-role";
import { updateOrderValidationSchema } from "../schema";
import { UpdateOrderPayload } from "../types";

export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid order id");
    }

    const user = await checkUserLoggedIn();
    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const body: UpdateOrderPayload = await req.json();

    const validation = updateOrderValidationSchema.safeParse(body);
    if (!validation.success) {
      const errors = validation.error.issues.map((issue) => issue.message);
      throw new APIError(errors[0]);
    }

    let order: Awaited<ReturnType<typeof queryOrder>>;

    if (user.role === "SELLER") {
      const shop = await prisma.shop.findUnique({
        where: { userId: user.id },
        select: { id: true }
      });

      if (!shop) {
        throw new APIError("Shop doesn't exist", 404);
      }

      order = await queryOrder(id, undefined, shop.id);
    }

    order = await queryOrder(id);

    if (!order) {
      throw new APIError("Order doesn't exist", 404);
    }

    const isDelivered = body.status === OrderStatus.DELIVERED;

    await prisma.order.update({
      where: { id },
      data: {
        status: body.status,
        ...(isDelivered && {
          isDelivered: true,
          deliveredAt: new Date()
        })
      }
    });

    return Response.json({ message: "Order Updated Successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid order id");
    }

    const user = await checkUserLoggedIn();
    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    let order: Awaited<ReturnType<typeof queryOrder>>;

    // FOR ADMIN USERS
    if (user.role === "ADMIN") {
      order = await queryOrder(id);
    }

    // // FOR SELLER USERS
    // if (user.role === "SELLER") {
    //   const shop = await prisma.shop.findUnique({
    //     where: { userId: user.id },
    //     select: { id: true }
    //   });

    //   if (!shop) {
    //     throw new APIError("Shop doesn't exist", 404);
    //   }

    //   order = await queryOrder(id, undefined, shop.id);
    // }

    order = await queryOrder(id, user.id);

    if (!order) {
      throw new APIError("Order doesn't exist", 404);
    }

    return Response.json(order);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid order id");
    }

    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) {
      throw new APIError("Order doesn't exist", 404);
    }

    await prisma.order.delete({ where: { id } });
    return Response.json({ message: "Order deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}

function queryOrder(id: string, userId?: string, shopId?: string) {
  return prisma.order.findUnique({
    where: {
      id,
      ...(userId && { userId }),
      ...(shopId && { shopId })
    }
  });
}
