export interface Card {
  id: number;
  title: string;
  color: string;
  amount1: string;
  amount2: number;
  status?: string;
  percentage: string;
}

export interface DayOfWeekSale {
  dayOfWeek: string;
  totalSales: number;
}

export interface Sales {
  today: number;
  monthly: number[];
  weekly: DayOfWeekSale[];
}
