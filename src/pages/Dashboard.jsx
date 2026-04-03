import { useApp } from "../context/AppContext";

const Dashboard = () => {
  const { transactions } = useApp();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-5 rounded-xl shadow-sm border hover:shadow-md transition">
        <p className="text-sm text-gray-500">Total Balance</p>
        <h2 className="text-2xl font-semibold mt-1">₹ {balance}</h2>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm border hover:shadow-md transition">
        <p className="text-sm text-gray-500">Income</p>
        <h2 className="text-2xl font-semibold text-green-600 mt-1">
          ₹ {income}
        </h2>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm border hover:shadow-md transition">
        <p className="text-sm text-gray-500">Expenses</p>
        <h2 className="text-2xl font-semibold text-red-500 mt-1">
          ₹ {expense}
        </h2>
      </div>
    </div>
  );
};

export default Dashboard;