import Grid from "@mui/material/Grid";

import Card1 from "./components/card-1";
import Analytics from "./components/analytics";
import WelcomeCard from "./components/welcome-card";
import RecentPurchase from "./components/recent-purchase";
import StockOutProducts from "./components/stock-out-products";

import { getSales } from "./api/get-sales";
import { getTotalOrdersAndProducts } from "./api/get-orders-products";

export async function DashboardPageView() {
  const [sales, totalOrdersAndProducts] = await Promise.all([
    getSales(),
    getTotalOrdersAndProducts()
  ]);

  return (
    <div className="pt-2 pb-2">
      <Grid container spacing={3}>
        <Grid size={{ lg: 8, md: 6, xs: 12 }}>
          <WelcomeCard salesAmount={sales.today} />
        </Grid>

        <Grid size={{ lg: 2, md: 3, sm: 6, xs: 12 }}>
          <Card1 title="Total Orders" amount={totalOrdersAndProducts.orders} />
        </Grid>

        <Grid size={{ lg: 2, md: 3, sm: 6, xs: 12 }}>
          <Card1 title="Total Products" amount={totalOrdersAndProducts.products} />
        </Grid>

        {/* SALES ANALYTICS AREA */}
        <Grid size={12}>
          <Analytics sales={sales} />
        </Grid>

        {/* RECENT PURCHASE AREA */}
        <Grid size={{ md: 7, xs: 12 }}>
          <RecentPurchase />
        </Grid>

        {/* STOCK OUT PRODUCTS */}
        <Grid size={{ md: 5, xs: 12 }}>
          <StockOutProducts />
        </Grid>
      </Grid>
    </div>
  );
}
