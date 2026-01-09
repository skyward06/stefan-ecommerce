import prisma from "lib/prisma";
import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin } from "../check-user-role";

export async function GET() {
  try {
    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const service = new SellerBalanceService();
    await service.processAllBalances();

    return Response.json({ message: "Seller balances calculated successfully." });
  } catch (error) {
    return handleAPIError(error);
  }
}

interface Order {
  id: string;
  totalAmount: number;
  shopId: string | null;
  platformFee: number | null;
}

type ShopOrders = Record<string, Order[]>;

class SellerBalanceService {
  private BATCH_SIZE = 2;

  async processAllBalances() {
    let cursor: string | undefined;

    while (true) {
      await new Promise((resolve) => setTimeout(resolve, 200));

      const orders = await this.fetchOrderBatch(cursor);

      if (orders.length === 0) {
        break; // No more orders to process
      }

      // The cursor for the next batch is the ID of the last processed order.
      cursor = orders[orders.length - 1].id;

      const ordersByShop = this.groupOrdersByShop(orders);

      await this.updateBalancesForShops(ordersByShop);
    }
  }

  // Fetches a single batch of orders from the database.
  private async fetchOrderBatch(cursor?: string): Promise<Order[]> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return prisma.order.findMany({
      take: this.BATCH_SIZE,

      ...(cursor && {
        skip: 1,
        cursor: { id: cursor }
      }),
      where: {
        status: "DELIVERED",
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
  }

  // Groups a list of orders by their shop ID.
  private groupOrdersByShop(orders: Order[]): ShopOrders {
    return orders.reduce<ShopOrders>((acc, order) => {
      const shopId = order.shopId!;
      if (!acc[shopId]) {
        acc[shopId] = [];
      }

      acc[shopId].push(order);
      return acc;
    }, {});
  }

  // Processes a batch of orders grouped by shop, and updates seller balances.
  private async updateBalancesForShops(ordersByShop: ShopOrders) {
    for (const [shopId, shopOrders] of Object.entries(ordersByShop)) {
      const totalSales = shopOrders.reduce((sum, o) => sum + o.totalAmount, 0);
      const platformFee = shopOrders.reduce((sum, o) => sum + (o.platformFee || 0), 0);

      const sellerEarnings = totalSales - platformFee;
      const orderIds = shopOrders.map((order) => order.id);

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
            availableBalance: { increment: sellerEarnings },
            netSales: { increment: totalSales },
            netEarnings: { increment: sellerEarnings }
          }
        });

        // Mark orders as calculated.
        await tx.order.updateMany({
          where: { id: { in: orderIds } },
          data: { isCalculated: true }
        });
      });
    }
  }
}
