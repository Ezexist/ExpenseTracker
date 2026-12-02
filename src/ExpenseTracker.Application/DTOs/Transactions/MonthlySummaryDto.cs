namespace ExpenseTracker.Application.DTOs.Transactions;

public class MonthlySummaryDto
{
    public int Month { get; set; }
    public int Year { get; set; }
    public decimal Income { get; set; }
    public decimal Expense { get; set; }
    public decimal Balance => Income - Expense;
}