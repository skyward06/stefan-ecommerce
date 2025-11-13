import prisma from "lib/prisma";
import { handleAPIError } from "lib/errors";

export async function GET() {
  try {
    const BATCH_SIZE = 100;
    let cursor: string | undefined;

    while (true) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const orders = await prisma.order.findMany({
        take: BATCH_SIZE,
        ...(cursor && {
          skip: 1,
          cursor: { id: cursor }
        }),
        where: {
          status: "COMPLETE",
          isCalculated: false,
          createdAt: { lt: today },
          shopId: { not: null }
        },
        select: {
          id: true,
          shopId: true,
          totalAmount: true,
          platformFee: true
        },
        orderBy: {
          id: "asc"
        }
      });

      if (orders.length === 0) {
        break;
      }

      cursor = orders[orders.length - 1].id;

      type ShopOrders = Record<string, typeof orders>;

      const ordersByShop = orders.reduce<ShopOrders>((acc, order) => {
        if (!order.shopId) return acc;
        if (!acc[order.shopId]) {
          acc[order.shopId] = [];
        }

        acc[order.shopId].push(order);
        return acc;
      }, {});

      for (const [shopId, shopOrders] of Object.entries(ordersByShop)) {
        const totalSales = shopOrders.reduce((sum, o) => sum + o.totalAmount, 0);
        const platformFee = shopOrders.reduce((sum, o) => sum + (o.platformFee || 0), 0);

        const sellerEarnings = totalSales - platformFee;
        const orderIds = shopOrders.map((order) => order.id);

        const orderIdChunks = chunkOrders(orderIds, 100);

        await prisma.$transaction(async (tx) => {
          await tx.sellerBalance.upsert({
            where: { shopId },
            create: {
              shopId,
              netSales: totalSales,
              netEarnings: sellerEarnings,
              availableBalance: sellerEarnings
            },
            update: {
              availableBalance: {
                increment: sellerEarnings
              },
              netSales: {
                increment: totalSales
              },
              netEarnings: {
                increment: sellerEarnings
              }
            }
          });

          for (const chunk of orderIdChunks) {
            await tx.order.updateMany({
              where: { id: { in: chunk } },
              data: { isCalculated: true }
            });
          }
        });
      }
    }

    return Response.json({ message: "Seller balances calculated successfully." });
  } catch (error) {
    return handleAPIError(error);
  }
}

// Helper to chunk an array into batches
function chunkOrders<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];

  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }

  return result;
}
