using ExpenseTracker.Application.DTOs.Budgets;
using FluentValidation;

namespace ExpenseTracker.Application.Validators;

public class CreateBudgetValidator : AbstractValidator<CreateBudgetDto>
{
    public CreateBudgetValidator()
    {
        RuleFor(x => x.Amount)
            .GreaterThan(0).WithMessage("Budget amount must be greater than zero.");

        RuleFor(x => x.Month)
            .InclusiveBetween(1, 12).WithMessage("Month must be between 1 and 12.");

        RuleFor(x => x.Year)
            .InclusiveBetween(1, 9999).WithMessage("Year must be between 1 and 9999.");

        RuleFor(x => x.CategoryId)
            .GreaterThan(0).WithMessage("A valid category ID is required.");
    }
}