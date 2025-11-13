import { cache } from "react";
import prisma from "lib/prisma";

const weekDays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

export const getSales = cache(async () => {
  const today = new Date();

  /**
   * TODAY'S TOTAL SALES
   */
  const todayStartDate = new Date(today);
  todayStartDate.setHours(0, 0, 0, 0); // Set time to the beginning of the day

  const todaysSales = await prisma.order.groupBy({
    by: ["createdAt"],
    _sum: { totalAmount: true },
    where: {
      createdAt: {
        gte: todayStartDate.toISOString(),
        lte: today.toISOString()
      }
    }
  });

  const totalSalesToday = todaysSales.reduce(
    (sum, entry) => sum + (entry._sum.totalAmount || 0),
    0
  );

  /**
   * WEEKLY SALES TOTAL
   */
  const currentDayOfWeek = today.getDay();
  const daysSinceMonday = currentDayOfWeek === 0 ? 6 : currentDayOfWeek - 1;

  const thisWeekStartDate = new Date(today);
  thisWeekStartDate.setDate(today.getDate() - daysSinceMonday);

  const weeklySales = await prisma.order.groupBy({
    by: ["createdAt"],
    _sum: { totalAmount: true },
    where: {
      createdAt: {
        gte: thisWeekStartDate.toISOString(),
        lte: today.toISOString()
      }
    }
  });

  const weeklySalesReport = weekDays.map((day) => {
    const totalSales = weeklySales
      .filter((entry) => entry.createdAt.getDay() === weekDays.indexOf(day))
      .reduce((sum, entry) => sum + (entry._sum.totalAmount || 0), 0);

    return { dayOfWeek: day, totalSales: totalSales };
  });

  /**
   * YEARLY SALES TOTAL
   */
  const thisYearStartDate = new Date(today.getFullYear(), 0, 1); // January 1st of the current year

  const yearlySales = await prisma.order.groupBy({
    by: ["createdAt"],
    _sum: { totalAmount: true },
    where: {
      createdAt: {
        gte: thisYearStartDate.toISOString(),
        lte: today.toISOString()
      }
    }
  });

  const monthlySalesReport = new Array(12).fill(0);

  yearlySales.forEach((entry) => {
    const month = entry.createdAt.getMonth();
    monthlySalesReport[month] += entry._sum.totalAmount || 0;
  });

  return {
    today: totalSalesToday,
    weekly: weeklySalesReport,
    monthly: monthlySalesReport
  };
});
