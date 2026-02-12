import { useEffect, useState } from "react";
import API from "../services/api";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

export default function Analytics({ refreshTrigger }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/analytics")
      .then((res) => setData(res.data))
      .catch((err) => console.error("Analytics error:", err));
  }, [refreshTrigger]); // Reloads when an expense is added!

  if (!data) return <p>Loading insights...</p>;

  // Format data for Recharts
  const chartData = Object.entries(data.categoryTotals).map(([name, value]) => ({ name, value }));

  return (
    <div className="analytics-container" style={{ padding: '20px', background: '#f9f9f9', borderRadius: '12px' }}>
      <h3>📊 AI Spending Insights</h3>
      <p style={{ background: '#e3f2fd', padding: '10px', borderRadius: '8px', borderLeft: '5px solid #2196f3' }}>
        <strong>AI Insight:</strong> {data.insight}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
        {/* PIE CHART */}
        <div style={{ width: '100%', maxWidth: '400px', height: '300px' }}>
          <h4>Category Breakdown</h4>
          <ResponsiveContainer>
            <PieChart>
              <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}