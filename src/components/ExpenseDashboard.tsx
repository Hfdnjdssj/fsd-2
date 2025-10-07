/**
 * ExpenseDashboard Component
 * 
 * This component displays a visual dashboard showing spending breakdown by category.
 * It calculates what percentage of total money was spent in each category.
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { BarChart3 } from "lucide-react";
import type { Expense } from "@/pages/Index";

interface ExpenseDashboardProps {
  expenses: Expense[]; // Array of all expenses
}

/**
 * Colors for each category in the pie chart
 * Each category gets a unique, vibrant color
 */
const CATEGORY_COLORS: Record<string, string> = {
  Food: "#f97316", // Orange
  Transport: "#3b82f6", // Blue
  Shopping: "#a855f7", // Purple
  Entertainment: "#ec4899", // Pink
  Bills: "#ef4444", // Red
  Healthcare: "#22c55e", // Green
  Education: "#6366f1", // Indigo
  Other: "#6b7280", // Gray
};

export const ExpenseDashboard = ({ expenses }: ExpenseDashboardProps) => {
  /**
   * Calculate total spending
   */
  const totalSpending = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  /**
   * Group expenses by category and calculate totals
   * This creates an object like: { Food: 150, Transport: 80, ... }
   */
  const categoryTotals: Record<string, number> = {};
  
  expenses.forEach((expense) => {
    if (categoryTotals[expense.category]) {
      // Category already exists, add to its total
      categoryTotals[expense.category] += expense.amount;
    } else {
      // New category, initialize with expense amount
      categoryTotals[expense.category] = expense.amount;
    }
  });

  /**
   * Convert categoryTotals to array format needed for pie chart
   * Calculate percentage for each category
   */
  const chartData = Object.entries(categoryTotals).map(([category, amount]) => {
    const percentage = ((amount / totalSpending) * 100).toFixed(1);
    return {
      name: category,
      value: amount,
      percentage: parseFloat(percentage),
    };
  });

  // Sort by value descending (highest spending first)
  chartData.sort((a, b) => b.value - a.value);

  /**
   * Custom label for pie chart slices
   * Shows percentage on each slice
   */
  const renderCustomLabel = (entry: any) => {
    return `${entry.percentage}%`;
  };

  // If no expenses, show empty state
  if (expenses.length === 0) {
    return (
      <Card className="shadow-lg">
        <CardHeader className="border-b border-border bg-primary/5">
          <CardTitle className="flex items-center gap-2 text-foreground">
            <BarChart3 className="w-6 h-6 text-primary" />
            Spending Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">
            Add some expenses to see your spending breakdown!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg">
      <CardHeader className="border-b border-border bg-primary/5">
        <CardTitle className="flex items-center gap-2 text-foreground">
          <BarChart3 className="w-6 h-6 text-primary" />
          Spending Dashboard - Category Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left Side: Pie Chart */}
          <div className="flex flex-col items-center justify-center">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Visual Breakdown
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={renderCustomLabel}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {/* Color each slice based on category */}
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={CATEGORY_COLORS[entry.name] || "#6b7280"}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => `$${value.toFixed(2)}`}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Right Side: Detailed Breakdown Table */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Detailed Breakdown
            </h3>
            <div className="space-y-3">
              {chartData.map((item) => (
                <div
                  key={item.name}
                  className="bg-secondary/50 rounded-lg p-4 hover:bg-secondary/70 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      {/* Color indicator dot */}
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: CATEGORY_COLORS[item.name] }}
                      />
                      <span className="font-semibold text-foreground">
                        {item.name}
                      </span>
                    </div>
                    <span className="text-lg font-bold text-primary">
                      {item.percentage}%
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-muted rounded-full h-2 mb-2">
                    <div
                      className="h-2 rounded-full transition-all duration-500"
                      style={{
                        width: `${item.percentage}%`,
                        backgroundColor: CATEGORY_COLORS[item.name],
                      }}
                    />
                  </div>

                  {/* Amount in dollars */}
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Amount Spent</span>
                    <span className="font-semibold text-foreground">
                      ${item.value.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
