/**
 * Main Expense Tracker Component
 * 
 * This is the primary page that manages all expense tracking functionality.
 * It uses React Hooks for state management and localStorage for data persistence.
 */

import { useState, useEffect } from "react";
import { ExpenseForm } from "@/components/ExpenseForm";
import { ExpenseList } from "@/components/ExpenseList";
import { ExpenseSummary } from "@/components/ExpenseSummary";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ExpenseDashboard } from "@/components/ExpenseDashboard";
import { Wallet } from "lucide-react";
import { toast } from "sonner";

// Define the structure of an Expense object
export interface Expense {
  id: string; // Unique identifier for each expense
  title: string; // Name/description of the expense
  amount: number; // Cost in dollars
  category: string; // Category like Food, Transport, etc.
  date: string; // Date when expense was made
}

const Index = () => {
  // State to store all expenses - starts as empty array
  const [expenses, setExpenses] = useState<Expense[]>([]);
  
  // State to track which category filter is active (or "all" for no filter)
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  /**
   * useEffect Hook - Runs once when component first loads
   * Purpose: Load saved expenses from localStorage
   */
  useEffect(() => {
    // Try to get expenses from localStorage
    const savedExpenses = localStorage.getItem("expenses");
    
    // If we found saved data, convert it from JSON string to JavaScript array
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    }
  }, []); // Empty array means this only runs once on component mount

  /**
   * Function to add a new expense
   * Called when user submits the expense form
   */
  const handleAddExpense = (expense: Omit<Expense, "id">) => {
    // Create new expense object with unique ID
    const newExpense: Expense = {
      ...expense, // Spread operator copies all properties from expense
      id: Date.now().toString(), // Use timestamp as unique ID
    };

    // Update expenses array by adding new expense to the beginning
    const updatedExpenses = [newExpense, ...expenses];
    
    // Update state with new array
    setExpenses(updatedExpenses);
    
    // Save to localStorage so data persists even after page refresh
    localStorage.setItem("expenses", JSON.stringify(updatedExpenses));
    
    // Show success message to user
    toast.success("Expense added successfully!");
  };

  /**
   * Function to delete an expense
   * Called when user clicks delete button on an expense
   */
  const handleDeleteExpense = (id: string) => {
    // Filter out the expense with matching id (keep all others)
    const updatedExpenses = expenses.filter((expense) => expense.id !== id);
    
    // Update state
    setExpenses(updatedExpenses);
    
    // Update localStorage
    localStorage.setItem("expenses", JSON.stringify(updatedExpenses));
    
    // Show success message
    toast.success("Expense deleted successfully!");
  };

  /**
   * Filter expenses based on selected category
   * If "all" is selected, return all expenses
   * Otherwise, return only expenses matching the category
   */
  const filteredExpenses =
    selectedCategory === "all"
      ? expenses
      : expenses.filter((expense) => expense.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <header className="bg-card border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            {/* Wallet icon with gradient background */}
            <div className="bg-primary text-primary-foreground p-3 rounded-xl">
              <Wallet className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Expense Tracker</h1>
              <p className="text-muted-foreground">Track your daily expenses easily</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Dashboard - Full Width at Top */}
        <div className="mb-8">
          <ExpenseDashboard expenses={expenses} />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column: Form and Summary */}
          <div className="lg:col-span-1 space-y-6">
            {/* Expense Form Component - handles adding new expenses */}
            <ExpenseForm onAddExpense={handleAddExpense} />
            
            {/* Summary Component - shows total expenses */}
            <ExpenseSummary expenses={filteredExpenses} />
          </div>

          {/* Right Column: Expense List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Category Filter Component - filter expenses by category */}
            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              expenses={expenses}
            />
            
            {/* Expense List Component - displays all expenses */}
            <ExpenseList
              expenses={filteredExpenses}
              onDeleteExpense={handleDeleteExpense}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
