/**
 * Get available payment methods for checkout
 */

import { NextResponse } from "next/server";
import { getTXCPaymentMethods } from "lib/txc-gateway";

export async function GET() {
  try {
    // Default payment methods available
    const paymentMethods = [
      {
        id: "TXC_CRYPTO",
        name: "TXC Crypto",
        description: "Pay with TXC cryptocurrency",
        icon: "crypto",
        enabled: true,
        networks: [] as { network: string; currency: string }[]
      }
    ];

    // Try to get TXC payment methods from the gateway
    try {
      const txcMethods = await getTXCPaymentMethods();
      const txcMethod = paymentMethods.find((m) => m.id === "TXC_CRYPTO");
      if (txcMethod && txcMethods.length > 0) {
        txcMethod.networks = txcMethods
          .filter((m) => m.enabled)
          .flatMap((m) =>
            m.currencies.map((currency) => ({
              network: m.network,
              currency
            }))
          );
      }
    } catch (error) {
      console.error("Failed to fetch TXC payment methods:", error);
    }

    return NextResponse.json({
      success: true,
      paymentMethods: paymentMethods.filter((m) => m.enabled)
    });
  } catch (error) {
    console.error("Failed to get payment methods:", error);
    return NextResponse.json(
      { success: false, error: "Failed to get payment methods" },
      { status: 500 }
    );
  }
}
