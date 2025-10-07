/**
 * ExpenseList Component
 * 
 * This component displays all expenses in a list format.
 * Each expense is shown as a card with delete functionality.
 */

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Receipt } from "lucide-react";
import type { Expense } from "@/pages/Index";

interface ExpenseListProps {
  expenses: Expense[]; // Array of expenses to display
  onDeleteExpense: (id: string) => void; // Function to call when deleting
}

/**
 * Helper function to get icon for each category
 */
const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    Food: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
    Transport: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    Shopping: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
    Entertainment: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
    Bills: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
    Healthcare: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
    Education: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
    Other: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  };
  return colors[category] || colors.Other;
};

/**
 * Format date to readable format
 */
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export const ExpenseList = ({ expenses, onDeleteExpense }: ExpenseListProps) => {
  // If no expenses, show empty state
  if (expenses.length === 0) {
    return (
      <Card className="shadow-md">
        <CardContent className="py-12 text-center">
          <Receipt className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">No expenses yet</h3>
          <p className="text-muted-foreground">
            Start tracking by adding your first expense!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground mb-4">Your Expenses</h2>
      
      <div className="space-y-3">
        {/* Map through expenses array and render each expense */}
        {expenses.map((expense) => (
          <Card
            key={expense.id}
            className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.01]"
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                {/* Left side: Expense details */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-lg text-foreground">
                      {expense.title}
                    </h3>
                    {/* Category badge */}
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(
                        expense.category
                      )}`}
                    >
                      {expense.category}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(expense.date)}
                  </p>
                </div>

                {/* Right side: Amount and delete button */}
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-primary">
                    {expense.amount.toFixed(2)}
                  </span>
                  
                  {/* Delete button */}
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => onDeleteExpense(expense.id)}
                    className="hover:scale-110 transition-transform"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
