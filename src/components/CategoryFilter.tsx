/**
 * CategoryFilter Component
 * 
 * This component allows users to filter expenses by category.
 * Shows category buttons with expense counts.
 */

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Filter } from "lucide-react";
import type { Expense } from "@/pages/Index";

interface CategoryFilterProps {
  selectedCategory: string; // Currently selected category
  onSelectCategory: (category: string) => void; // Function to call when category changes
  expenses: Expense[]; // All expenses to count per category
}

const CATEGORIES = [
  "All",
  "Food",
  "Transport",
  "Shopping",
  "Entertainment",
  "Bills",
  "Healthcare",
  "Education",
  "Other",
];

export const CategoryFilter = ({
  selectedCategory,
  onSelectCategory,
  expenses,
}: CategoryFilterProps) => {
  /**
   * Count expenses for each category
   */
  const getCategoryCount = (category: string) => {
    if (category === "All") return expenses.length;
    return expenses.filter((expense) => expense.category === category).length;
  };

  return (
    <Card className="shadow-md">
      <CardContent className="pt-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Filter by Category</h3>
        </div>
        
        {/* Category filter buttons */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const count = getCategoryCount(category);
            const isSelected =
              selectedCategory === (category === "All" ? "all" : category);

            return (
              <Button
                key={category}
                variant={isSelected ? "default" : "outline"}
                size="sm"
                onClick={() =>
                  onSelectCategory(category === "All" ? "all" : category)
                }
                className={
                  isSelected
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "hover:bg-primary/10 hover:text-primary hover:border-primary"
                }
              >
                {category}
                {count > 0 && (
                  <span
                    className={`ml-2 px-2 py-0.5 rounded-full text-xs font-semibold ${
                      isSelected
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-primary/20 text-primary"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
