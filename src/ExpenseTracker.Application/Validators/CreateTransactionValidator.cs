using ExpenseTracker.Application.DTOs.Transactions;
using FluentValidation;

namespace ExpenseTracker.Application.Validators;

public class CreateTransactionValidator : AbstractValidator<CreateTransactionDto>
{
    public CreateTransactionValidator()
    {
        RuleFor(x => x.Amount)
            .GreaterThan(0).WithMessage("Amount must be greater than zero.");

        RuleFor(x => x.Type)
            .IsInEnum().WithMessage("Invalid transaction type.");

        RuleFor(x => x.Description)
            .MaximumLength(250).WithMessage("Description cannot exceed 250 characters.");

        RuleFor(x => x.Date)
            .NotEqual(default(DateOnly)).WithMessage("Transaction date is required.");

        RuleFor(x => x.CategoryId)
            .GreaterThan(0).WithMessage("A valid category ID is required.");
    }
}