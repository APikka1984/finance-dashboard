import Navbar from "./components/UI/Navbar";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <Dashboard />
        <Transactions />
      </div>
    </div>
  );
}