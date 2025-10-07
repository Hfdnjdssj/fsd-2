/**
 * ExpenseSummary Component
 * 
 * This component calculates and displays the total of all expenses.
 * It also shows the count of expenses.
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TrendingUp } from "lucide-react";
import type { Expense } from "@/pages/Index";

interface ExpenseSummaryProps {
  expenses: Expense[]; // Array of expenses to calculate total from
}

export const ExpenseSummary = ({ expenses }: ExpenseSummaryProps) => {
  /**
   * Calculate total expenses
   * Uses reduce() to sum up all expense amounts
   */
  const totalExpenses = expenses.reduce((total, expense) => {
    return total + expense.amount;
  }, 0); // Start with 0 as initial value

  // Count number of expenses
  const expenseCount = expenses.length;

  return (
    <Card className="shadow-lg border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-foreground">
          <TrendingUp className="w-5 h-5 text-primary" />
          Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Total Amount Display */}
        <div className="bg-card rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">Total Expenses</span>
            <DollarSign className="w-5 h-5 text-primary" />
          </div>
          <p className="text-4xl font-bold text-primary">
            ${totalExpenses.toFixed(2)}
          </p>
        </div>

        {/* Expense Count */}
        <div className="flex items-center justify-between bg-card rounded-lg p-4 border border-border">
          <span className="text-sm font-medium text-muted-foreground">Total Items</span>
          <span className="text-2xl font-bold text-foreground">{expenseCount}</span>
        </div>

        {/* Average Expense (only show if there are expenses) */}
        {expenseCount > 0 && (
          <div className="flex items-center justify-between bg-card rounded-lg p-4 border border-border">
            <span className="text-sm font-medium text-muted-foreground">Average</span>
            <span className="text-xl font-semibold text-accent">
              ${(totalExpenses / expenseCount).toFixed(2)}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
