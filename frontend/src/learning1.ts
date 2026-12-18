interface Transaction {
    id: number;
    name: string;
    amount: number;
    type: "Income" | "Expense";
}
const transactions: Transaction[] = [
    {
        id: 1,
        name: "Food",
        amount: 500,
        type: "Expense"
    },
    {
        id: 2,
        name: "Salary",
        amount: 2000,
        type: "Income"
    }
];

const expenses = transactions.filter(
    t => t.type === " Expense"
);

const incomes = transactions.filter(
    t => t.type === "Income"
);

const names = transactions.map(t => t.name);

const totalAmount = transactions.reduce(
    (sum, t) => sum + t.amount,
    0
);

console.log(expenses, names, totalAmount);