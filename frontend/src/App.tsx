import "./App.css";
function App() {
    return (
        <div>
            <h1>Expense Tracker</h1>
            <div>
                <h2>Add transaction</h2>
                <input
                    type="text"
                    placeholder="Transcation Name"
                />
                <input
                    type="number"
                    placeholder="Transcation Amount"
                />
                <input
                    type="date"
                    placeholder="Transcation Date"
                />
                <button>Add Transaction</button>
            </div>

            <div>
                <h2>My transactions</h2>
                <ul>
                    <li>Grocories</li>
                    <li>Salary</li>
                    <li>Transport</li>
                </ul>
            </div>
        </div>
    );
}

export default App;
