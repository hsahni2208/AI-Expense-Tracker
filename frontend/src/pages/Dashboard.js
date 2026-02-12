import { useEffect, useState } from "react";
import API from "../services/api";
import Analytics from "../components/Analytics";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => { fetchExpenses(); }, []);

  const fetchExpenses = async () => {
    const res = await API.get("/expenses");
    setExpenses(res.data);
  };

  const addExpense = async () => {
    if (!amount || !description) return;
    setLoading(true); // Start animation/loading
    try {
      await API.post("/expenses", { amount: Number(amount), description });
      setAmount("");
      setDescription("");
      await fetchExpenses();
      setRefreshTrigger(prev => prev + 1); // This updates the charts!
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: 'auto', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>💰 AI Expense Tracker</h2>
        <button onClick={() => { localStorage.removeItem("token"); window.location.replace("/"); }} 
                style={{ background: '#ff4d4d', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>
          Logout
        </button>
      </header>

      <div style={{ background: '#fff', padding: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', borderRadius: '10px', marginBottom: '30px' }}>
        <h3>Add New Expense</h3>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input type="number" placeholder="₹ Amount" value={amount} onChange={(e) => setAmount(e.target.value)} style={inputStyle} />
          <input placeholder="What did you buy?" value={description} onChange={(e) => setDescription(e.target.value)} style={inputStyle} />
          <button onClick={addExpense} disabled={loading} style={btnStyle}>
            {loading ? "AI is Categorizing..." : "Add Expense"}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div>
          <h3>Recent Transactions</h3>
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {expenses.map(e => (
              <div key={e._id} style={cardStyle}>
                <span>{e.description}</span>
                <span style={{ fontWeight: 'bold' }}>₹{e.amount}</span>
                <small style={{ background: '#eee', padding: '2px 8px', borderRadius: '10px' }}>{e.category}</small>
              </div>
            ))}
          </div>
        </div>
        
        <Analytics refreshTrigger={refreshTrigger} />
      </div>
    </div>
  );
}

const inputStyle = { padding: '10px', borderRadius: '5px', border: '1px solid #ccc', flex: 1 };
const btnStyle = { padding: '10px 20px', borderRadius: '5px', border: 'none', background: '#4CAF50', color: 'white', cursor: 'pointer' };
const cardStyle = { display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #eee', alignItems: 'center' };