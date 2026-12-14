import "./App.css";
function App() {
    return (
        <div>
            <h1 className="app-title">Expense Tracker</h1>
            <div className="transaction-form">
                <h2 className="section-title">Add transaction</h2>
                <div className="inputs-container">
                    <input
                        type="text"
                        placeholder="Transaction  Name"
                    />
                    <input
                        type="number"
                        placeholder="Transaction  Amount"
                    />
                    <input
                        type="date"
                        placeholder="Transaction  Date"
                    />
                </div>
                <button className="add-button">Add Transaction</button>
            </div>

            <div className="buttons-container">
                <button className="add-button">Add</button>
                <button className="remove-button">Remove</button>
                <button className="cancel-button">Update</button>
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
