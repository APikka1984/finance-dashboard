import { useApp } from "../../context/AppContext";

const InsightsCard = () => {
  const { transactions } = useApp();

  const expenses = transactions.filter((t) => t.type === "expense");

  const categoryTotals = {};

  expenses.forEach((t) => {
    categoryTotals[t.category] =
      (categoryTotals[t.category] || 0) + t.amount;
  });

  const topCategory = Object.keys(categoryTotals).reduce((a, b) =>
    categoryTotals[a] > categoryTotals[b] ? a : b
  );

  return (
    <div className="bg-white p-4 rounded shadow mt-6">
      <h3 className="font-bold mb-2">Insights</h3>
      <p>Top spending category: {topCategory}</p>
    </div>
  );
};

export default InsightsCard;