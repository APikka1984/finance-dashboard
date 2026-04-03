import { useApp } from "../../context/AppContext";

const RoleSwitcher = () => {
  const { role, setRole } = useApp();

  return (
    <select
      value={role}
      onChange={(e) => setRole(e.target.value)}
      className="border px-3 py-2 rounded-lg"
    >
      <option value="Viewer">Viewer</option>
      <option value="Admin">Admin</option>
    </select>
  );
};

export default RoleSwitcher;