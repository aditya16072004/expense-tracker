import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import "./App.css";
function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);
  const titleRef = useRef(null);
  // Focus on input
  useEffect(() => {
    titleRef.current.focus();
  }, []);
  // Fetch Mock API Data
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((response) => response.json())
      .then((data) => {
        const apiExpenses = data.map((item) => ({
          id: item.id,
          title: item.title.substring(0, 15),
          amount: Math.floor(Math.random() * 1000) + 100,
        }));
        setExpenses(apiExpenses);
      });
  }, []);
  // Add Expense
  const addExpense = useCallback(() => {
    if (title === "" || amount === "") return;
    const newExpense = {
      id: Date.now(),
      title,
      amount: Number(amount),
    };
    setExpenses((prev) => [...prev, newExpense]);
    setTitle("");
    setAmount("");
    titleRef.current.focus();
  }, [title, amount]);
  // Delete Expense
  const deleteExpense = useCallback((id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  }, []);
  // Total Expense
  const totalExpense = useMemo(() => {
    return expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  }, [expenses]);
  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <div className="form">
        <input
          ref={titleRef}
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={addExpense}>Add Expense</button>
      </div>
      <h2>Total Expense : ₹ {totalExpense}</h2>
      <div className="expense-list">
        {expenses.map((expense) => (
          <div className="expense-card" key={expense.id}>
            <div>
              <h3>{expense.title}</h3>
              <p>₹ {expense.amount}</p>
            </div>
            <button
              className="delete-btn"
              onClick={() => deleteExpense(expense.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default App;