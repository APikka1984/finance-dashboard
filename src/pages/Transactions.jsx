import { useApp } from "../context/AppContext";
import { useState } from "react";

const Transactions = () => {
  const {
    transactions,
    search,
    setSearch,
    filterType,
    setFilterType,
    role,
    setTransactions,
  } = useApp();

  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    category: "",
    amount: "",
    type: "expense",
  });

  // Filter logic
  const filteredData = transactions
    .filter((t) =>
      t.category.toLowerCase().includes(search.toLowerCase())
    )
    .filter((t) => (filterType === "all" ? true : t.type === filterType));

  // Add Transaction
  const handleAddTransaction = () => {
    const newTx = {
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      amount: Math.floor(Math.random() * 1000) + 100,
      category: "Misc",
      type: Math.random() > 0.5 ? "income" : "expense",
    };

    setTransactions((prev) => [newTx, ...prev]);
  };

  // Delete
  const handleDelete = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // Start Edit
  const handleEdit = (tx) => {
    setEditingId(tx.id);
    setEditData({
      category: tx.category,
      amount: tx.amount,
      type: tx.type,
    });
  };

  // Save Edit
  const handleSave = (id) => {
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, ...editData, amount: Number(editData.amount) } : t
      )
    );
    setEditingId(null);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-lg font-semibold mb-4">Transactions</h2>

      {role === "Admin" && (
        <button
          onClick={handleAddTransaction}
          className="mb-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Add Transaction
        </button>
      )}

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-3 py-2 w-full"
        />

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* Table */}
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500 border-b">
            <th className="py-2">Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Type</th>
            {role === "Admin" && <th>Actions</th>}
          </tr>
        </thead>

        <tbody>
          {filteredData.map((t) => (
            <tr key={t.id} className="border-b hover:bg-gray-50">
              <td className="py-2">{t.date}</td>

              {/* Editable Fields */}
              <td>
                {editingId === t.id ? (
                  <input
                    value={editData.category}
                    onChange={(e) =>
                      setEditData({ ...editData, category: e.target.value })
                    }
                    className="border px-2 py-1 rounded"
                  />
                ) : (
                  t.category
                )}
              </td>

              <td>
                {editingId === t.id ? (
                  <input
                    type="number"
                    value={editData.amount}
                    onChange={(e) =>
                      setEditData({ ...editData, amount: e.target.value })
                    }
                    className="border px-2 py-1 rounded w-20"
                  />
                ) : (
                  `₹ ${t.amount}`
                )}
              </td>

              <td>
                {editingId === t.id ? (
                  <select
                    value={editData.type}
                    onChange={(e) =>
                      setEditData({ ...editData, type: e.target.value })
                    }
                    className="border px-2 py-1 rounded"
                  >
                    <option value="income">income</option>
                    <option value="expense">expense</option>
                  </select>
                ) : (
                  <span
                    className={
                      t.type === "income"
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    {t.type}
                  </span>
                )}
              </td>

              {/* Actions */}
              {role === "Admin" && (
                <td className="flex gap-2">
                  {editingId === t.id ? (
                    <button
                      onClick={() => handleSave(t.id)}
                      className="text-blue-600"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => handleEdit(t)}
                      className="text-yellow-600"
                    >
                      Edit
                    </button>
                  )}

                  <button
                    onClick={() => handleDelete(t.id)}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Transactions;