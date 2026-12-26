import { useEffect, useState } from "react";

import {
  getInventoryOverview,
  getProfitSummary,
  getMonthlyProfit,
  getStockStatus,
} from "@/lib/api";

import { safeArray } from "@/helpers/array";

import type {
  InventoryResponse,
  ProfitSummaryResponse,
  MonthlyDataPoint,
  Product,
  InventoryStats,
  StockStatusResponse,
} from "@/types/analytics";

export default function useInventoryAnalytics() {
  const [inventory, setInventory] = useState<InventoryResponse | null>(null);
  const [profitSummary, setProfitSummary] =
    useState<ProfitSummaryResponse | null>(null);

  const [monthly, setMonthly] = useState<MonthlyDataPoint[]>([]);

  const [deadStock, setDeadStock] = useState<Product[]>([]);
  const [lowStock, setLowStock] = useState<Product[]>([]);
  const [positiveStock, setPositiveStock] = useState<Product[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getInventoryOverview(),
      getProfitSummary(),
      getMonthlyProfit(12),
      getStockStatus(),
    ])
      .then(([inv, profit, monthlyResp, stockResp]) => {
        setInventory(inv);
        setProfitSummary(profit);
        setMonthly(safeArray(monthlyResp));

        const stock = stockResp as StockStatusResponse;

        setDeadStock(safeArray(stock.dead));
        setLowStock(safeArray(stock.low));
        setPositiveStock(safeArray(stock.positive));
      })
      .finally(() => setLoading(false));
  }, []);

  const stats: InventoryStats = inventory?.stats ?? {
    totalProducts: 0,
    totalStockUnits: 0,
    totalInventoryValue: 0,
    totalPotentialRevenue: 0,
    totalPotentialProfit: 0,
  };

  const products = safeArray(inventory?.products);
  const topProducts = safeArray(profitSummary?.topProfitableProducts);

  const totalInvestment =
    profitSummary?.totalInvestment ?? stats.totalInventoryValue;

  const totalRevenue =
    profitSummary?.totalRevenue ?? stats.totalPotentialRevenue;

  const totalProfit = profitSummary?.totalProfit ?? stats.totalPotentialProfit;

  const profitMargin = totalRevenue
    ? ((totalProfit / totalRevenue) * 100).toFixed(1)
    : "0";

  const calculateDays = (p: Product): number => {
    if (!p.lastSoldAt) return 9999;
    return (Date.now() - new Date(p.lastSoldAt).getTime()) / 86400000;
  };

  const fastMovers = products.filter((p) => calculateDays(p) <= 7);

  const slowMovers = products.filter((p) => {
    const days = calculateDays(p);
    return days > 7 && days <= 90;
  });

  return {
    loading,
    monthly,
    deadStock,
    lowStock,
    positiveStock,
    stats,
    products,
    topProducts,
    totalInvestment,
    totalRevenue,
    totalProfit,
    profitMargin,
    fastMovers,
    slowMovers,
  };
}
