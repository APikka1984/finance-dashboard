import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
} from "recharts";
import { useApp } from "../../context/AppContext";

const Charts = () => {
  const { transactions } = useApp();

  const categoryData = Object.values(
    transactions.reduce((acc, curr) => {
      if (curr.type === "expense") {
        acc[curr.category] = acc[curr.category] || {
          name: curr.category,
          value: 0,
        };
        acc[curr.category].value += curr.amount;
      }
      return acc;
    }, {})
  );

  return (
    <div className="grid md:grid-cols-2 gap-6 mt-6">
      
      {/* Pie Chart */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="mb-2 font-semibold">Spending Breakdown</h3>
        <PieChart width={300} height={250}>
          <Pie data={categoryData} dataKey="value" outerRadius={80}>
            {categoryData.map((_, index) => (
              <Cell key={index} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

      {/* Line Chart */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="mb-2 font-semibold">Balance Trend</h3>
        <LineChart width={300} height={250} data={transactions}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" />
        </LineChart>
      </div>
    </div>
  );
};

export default Charts;