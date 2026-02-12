import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post("/auth/register", form);
      // Save token and jump to dashboard
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed. Try a different email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={authWrapper}>
      <div style={authCard}>
        <div style={logoArea}>
          <span style={{ fontSize: '40px' }}>🚀</span>
          <h2 style={{ margin: '10px 0' }}>Create Account</h2>
          <p style={{ color: '#64748b', fontSize: '14px' }}>Start tracking your expenses with AI</p>
        </div>

        <form onSubmit={submit} style={formStyle}>
          <div style={inputGroup}>
            <label style={labelStyle}>Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              style={inputStyle}
              onChange={e => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div style={inputGroup}>
            <label style={labelStyle}>Email Address</label>
            <input
              type="email"
              placeholder="name@company.com"
              style={inputStyle}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div style={inputGroup}>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              style={inputStyle}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <button type="submit" disabled={loading} style={registerBtn}>
            {loading ? "Creating Account..." : "Join Now"}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px' }}>
          Already have an account? <Link to="/" style={{ color: '#2563eb', fontWeight: '600', textDecoration: 'none' }}>Login</Link>
        </p>
      </div>
    </div>
  );
}

// CONSISTENT STYLING
const authWrapper = {
  display: 'flex', justifyContent: 'center', alignItems: 'center',
  minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: '"Inter", sans-serif'
};
const authCard = {
  backgroundColor: '#ffffff', padding: '40px', borderRadius: '24px',
  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)', width: '100%', maxWidth: '400px'
};
const logoArea = { textAlign: 'center', marginBottom: '30px' };
const formStyle = { display: 'flex', flexDirection: 'column', gap: '20px' };
const inputGroup = { display: 'flex', flexDirection: 'column', gap: '8px' };
const labelStyle = { fontSize: '14px', fontWeight: '500', color: '#1e293b' };
const inputStyle = {
  padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0',
  fontSize: '16px', outline: 'none'
};
const registerBtn = {
  padding: '12px', borderRadius: '10px', border: 'none',
  backgroundColor: '#2563eb', color: 'white', fontSize: '16px',
  fontWeight: '600', cursor: 'pointer', marginTop: '10px'
};