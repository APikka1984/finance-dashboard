import RoleSwitcher from "./RoleSwitcher";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center px-6 py-4 bg-white border-b shadow-sm">
      <h1 className="text-xl font-semibold">Finance Dashboard</h1>
      <RoleSwitcher />
    </div>
  );
};

export default Navbar;